import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Lead from '../models/Lead';
import User from '../models/User';

const LeadModel = Lead as any;
const UserModel = User as any;

let isUsingMongoDB = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('\n❌ CRITICAL CONFIGURATION ERROR: MONGODB_URI environment variable is missing.');
    console.error('MongoDB Atlas is required in production. Please check your .env settings.\n');
    throw new Error('MONGODB_URI environment variable is required.');
  }

  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(uri);
    isUsingMongoDB = true;
    console.log('\n✅ Connected to MongoDB Atlas successfully.');
    
    // Seed database with default first Super Admin account
    await seedDatabase();
    return true;
  } catch (error) {
    console.error('\n❌ MongoDB Connection Error:', error);
    throw error;
  }
}

async function seedDatabase() {
  try {
    // Check if we have users. If not, seed a default Super Admin account
    const userCount = await UserModel.countDocuments();
    if (userCount === 0) {
      console.log('🌱 Database: No users found. Seeding first default accounts...');
      
      const superAdminEmail = process.env.DEFAULT_SUPER_ADMIN_EMAIL || 'superadmin@urjacon-solar.com';
      const superAdminPassword = process.env.DEFAULT_SUPER_ADMIN_PASSWORD || 'Super789!';

      console.log(`🌱 Seeding default SUPER_ADMIN user (${superAdminEmail})...`);
      await UserModel.create({
        name: 'Urjacon Chief Officer',
        email: superAdminEmail,
        passwordHash: bcrypt.hashSync(superAdminPassword, 10),
        role: 'SUPER_ADMIN',
        phone: '9876543210',
        district: 'Lucknow',
        state: 'Uttar Pradesh',
        status: 'Active',
        mustChangePassword: true, // Force password change on first login!
        createdAt: new Date()
      });

      // Also create a sample installer for testing out of the box
      const installerEmail = 'installer@upneda-solar.in';
      const installerPassword = 'installer123_temp';
      console.log(`🌱 Seeding sample INSTALLER user (${installerEmail})...`);
      await UserModel.create({
        name: 'Inspector Verma',
        email: installerEmail,
        passwordHash: bcrypt.hashSync(installerPassword, 10),
        role: 'INSTALLER',
        phone: '8765432109',
        district: 'Lucknow',
        state: 'Uttar Pradesh',
        status: 'Active',
        mustChangePassword: true,
        createdAt: new Date()
      });
    }

    // Backfill any leads missing applicationId
    const leadsMissingId = await LeadModel.find({ $or: [{ applicationId: { $exists: false } }, { applicationId: '' }] });
    if (leadsMissingId.length > 0) {
      console.log(`🔧 DB Support: Backfilling ${leadsMissingId.length} leads with unique application IDs...`);
      const currentYear = new Date().getFullYear();
      let count = await LeadModel.countDocuments({ applicationId: { $exists: true, $ne: '' } });
      for (const lead of leadsMissingId) {
        let isUnique = false;
        let finalAppId = '';
        while (!isUnique) {
          count++;
          const sequenceNum = String(count).padStart(5, '0');
          const candidate = `UPSOLAR${currentYear}${sequenceNum}`;
          const existing = await LeadModel.findOne({ applicationId: candidate });
          if (!existing) {
            finalAppId = candidate;
            isUnique = true;
          }
        }
        lead.applicationId = finalAppId;
        await lead.save();
      }
      console.log('✅ DB Support: Backfill completed.');
    }
  } catch (err) {
    console.error('Error seeding database:', err);
  }
}

function verifyConnection() {
  if (mongoose.connection.readyState !== 1) {
    throw new Error('Database connection is not active. Please ensure MongoDB Atlas is configured and running.');
  }
}

// Resilient API Interface Layer
export const dbEngine = {
  isMongoActive: () => isUsingMongoDB && mongoose.connection.readyState === 1,

  // --- Lead CRUD Methods with Role-based Visibility Filtering ---
  getLeads: async (user?: { role: string; email: string; id?: string }): Promise<any[]> => {
    verifyConnection();
    
    let query: any = {};
    if (user) {
      const emailLower = user.email.trim().toLowerCase();
      if (user.role === 'VENDOR') {
        // Vendors only see leads explicitly assigned to them
        query = { 
          $or: [
            { assignedVendorId: emailLower },
            { assignedVendorId: user.id }
          ]
        };
      } else if (user.role === 'INSTALLER') {
        // Installers only see leads explicitly assigned to them
        query = { 
          $or: [
            { assignedInstallerId: emailLower },
            { assignedInstallerId: user.id }
          ]
        };
      }
    }

    const docs = await LeadModel.find(query).sort({ dateCreated: -1 });
    return docs.map((doc: any) => doc.toObject());
  },

  getLeadsToSync: async (): Promise<any[]> => {
    verifyConnection();
    const docs = await LeadModel.find({ syncedToGoogleSheets: false });
    return docs.map((doc: any) => doc.toObject());
  },

  createLead: async (leadData: any): Promise<any> => {
    verifyConnection();
    
    // Generate unique Application ID if not provided (e.g. UPSOLAR202600001)
    let finalAppId = leadData.applicationId;
    if (!finalAppId) {
      const currentYear = new Date().getFullYear();
      let isUnique = false;
      let count = await LeadModel.countDocuments();
      while (!isUnique) {
        count++;
        const sequenceNum = String(count).padStart(5, '0');
        const candidate = `UPSOLAR${currentYear}${sequenceNum}`;
        const existing = await LeadModel.findOne({ applicationId: candidate });
        if (!existing) {
          finalAppId = candidate;
          isUnique = true;
        }
      }
    }

    const data = {
      name: leadData.name,
      phone: leadData.phone,
      email: leadData.email || 'no-email@urjacon-solar.com',
      address: leadData.address || '',
      district: leadData.district || 'Lucknow',
      discom: leadData.discom || 'MVVNL',
      monthlyBill: Number(leadData.monthlyBill || 0),
      plantCapacityKw: Number(leadData.plantCapacityKw || 3),
      roofAreaSqFt: Number(leadData.roofAreaSqFt || 300),
      status: leadData.status || 'New Lead',
      syncedToGoogleSheets: leadData.syncedToGoogleSheets || false,
      notes: leadData.notes || '',
      dateCreated: leadData.dateCreated ? new Date(leadData.dateCreated) : new Date(),
      
      // Assignments
      assignedVendorId: leadData.assignedVendorId || '',
      assignedVendorName: leadData.assignedVendorName || '',
      assignedInstallerId: leadData.assignedInstallerId || '',
      assignedInstallerName: leadData.assignedInstallerName || '',
      installationDate: leadData.installationDate || '',
      commissionAmount: Number(leadData.commissionAmount || 0),

      // Solar ERP Automation fields
      applicationId: finalAppId,
      subsidyStatus: leadData.subsidyStatus || 'Pending',
      paymentTotalCost: Number(leadData.paymentTotalCost || (leadData.plantCapacityKw ? leadData.plantCapacityKw * 55000 : 165000)), // dynamic default cost if not specified
      paymentAdvancePaid: Number(leadData.paymentAdvancePaid || 0),
      paymentRemainingAmount: Number(leadData.paymentRemainingAmount || (leadData.plantCapacityKw ? leadData.plantCapacityKw * 55000 : 165000)),
      paymentStatus: leadData.paymentStatus || 'Pending',
      
      documents: leadData.documents || {
        aadhaarCard: { url: '', status: 'Pending', notes: '' },
        electricBill: { url: '', status: 'Pending', notes: '' },
        housePhoto: { url: '', status: 'Pending', notes: '' },
        roofPhoto: { url: '', status: 'Pending', notes: '' }
      },

      installationProof: leadData.installationProof || {
        beforePhoto: '',
        afterPhoto: '',
        meterPhoto: ''
      }
    };

    const doc = await LeadModel.create(data);
    return doc.toObject();
  },

  updateLead: async (id: string, updateData: any, user?: { role: string; email: string; id?: string }): Promise<any> => {
    verifyConnection();
    
    // Safety check: if user is VENDOR or INSTALLER, make sure they are authorized to update this specific lead
    if (user && (user.role === 'VENDOR' || user.role === 'INSTALLER')) {
      const lead = await LeadModel.findById(id);
      if (!lead) return null;
      const emailLower = user.email.trim().toLowerCase();
      if (user.role === 'VENDOR') {
        if (lead.assignedVendorId !== emailLower && lead.assignedVendorId !== user.id) {
          throw new Error('Access denied: You are not authorized to update this lead.');
        }
      } else if (user.role === 'INSTALLER') {
        if (lead.assignedInstallerId !== emailLower && lead.assignedInstallerId !== user.id) {
          throw new Error('Access denied: You are not authorized to update this lead.');
        }
      }
    }

    const doc = await LeadModel.findByIdAndUpdate(id, updateData, { new: true });
    if (doc) return doc.toObject();
    return null;
  },

  deleteLead: async (id: string): Promise<boolean> => {
    verifyConnection();
    const res = await LeadModel.findByIdAndDelete(id);
    return !!res;
  },

  // --- Complete User Management Methods (SUPER_ADMIN Controlled) ---
  getUsers: async (): Promise<any[]> => {
    verifyConnection();
    const docs = await UserModel.find({}).sort({ createdAt: -1 });
    return docs.map((doc: any) => {
      const u = doc.toObject();
      delete u.passwordHash; // Security boundary: never send hashes to frontend
      return u;
    });
  },

  findUserByEmail: async (email: string): Promise<any | null> => {
    verifyConnection();
    const cleanEmail = email.trim().toLowerCase();
    const doc = await UserModel.findOne({ email: new RegExp(`^${cleanEmail}$`, 'i') });
    return doc ? doc.toObject() : null;
  },

  findUserById: async (id: string): Promise<any | null> => {
    verifyConnection();
    const doc = await UserModel.findById(id);
    return doc ? doc.toObject() : null;
  },

  createUser: async (userData: any): Promise<any> => {
    verifyConnection();
    const doc = await UserModel.create({
      name: userData.name.trim(),
      email: userData.email.trim().toLowerCase(),
      phone: userData.phone ? userData.phone.trim() : '',
      role: userData.role,
      district: userData.district || '',
      state: userData.state || 'Uttar Pradesh',
      passwordHash: bcrypt.hashSync(userData.password, 10),
      status: userData.status || 'Active',
      mustChangePassword: userData.mustChangePassword !== undefined ? userData.mustChangePassword : true,
      createdAt: new Date()
    });
    return doc.toObject();
  },

  updateUser: async (id: string, updateData: any): Promise<any> => {
    verifyConnection();
    // Support password updating with hashing if included
    if (updateData.password) {
      updateData.passwordHash = bcrypt.hashSync(updateData.password, 10);
      delete updateData.password;
    }
    const doc = await UserModel.findByIdAndUpdate(id, updateData, { new: true });
    if (doc) {
      const u = doc.toObject();
      delete u.passwordHash;
      return u;
    }
    return null;
  },

  deleteUser: async (id: string): Promise<boolean> => {
    verifyConnection();
    const res = await UserModel.findByIdAndDelete(id);
    return !!res;
  },

  countSuperAdmins: async (): Promise<number> => {
    verifyConnection();
    return await UserModel.countDocuments({ role: 'SUPER_ADMIN' });
  }
};
