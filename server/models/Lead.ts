import mongoose, { Schema, Document } from 'mongoose';

export interface ILead extends Document {
  name: string;
  phone: string;
  email: string;
  address: string;
  district: string;
  discom: string;
  monthlyBill: number;
  plantCapacityKw: number;
  roofAreaSqFt: number;
  status: string;
  syncedToGoogleSheets: boolean;
  notes: string;
  dateCreated: Date;

  // New assignment & project tracking fields
  assignedVendorId?: string;
  assignedVendorName?: string;
  assignedInstallerId?: string;
  assignedInstallerName?: string;
  installationDate?: string;
  commissionAmount?: number;

  // Solar ERP Customer Tracking & Automation Fields
  applicationId?: string;
  subsidyStatus?: string; // 'Pending' | 'Approved' | 'Received'
  paymentTotalCost?: number;
  paymentAdvancePaid?: number;
  paymentRemainingAmount?: number;
  paymentStatus?: string; // 'Pending' | 'Partial' | 'Completed'

  documents?: {
    aadhaarCard?: { url: string; status: string; notes: string };
    electricBill?: { url: string; status: string; notes: string };
    housePhoto?: { url: string; status: string; notes: string };
    roofPhoto?: { url: string; status: string; notes: string };
  };

  installationProof?: {
    beforePhoto?: string;
    afterPhoto?: string;
    meterPhoto?: string;
  };
}

const LeadSchema: Schema = new Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, default: 'no-email@urjacon-solar.com' },
  address: { type: String, default: '' },
  district: { type: String, required: true },
  discom: { type: String, default: '' },
  monthlyBill: { type: Number, required: true },
  plantCapacityKw: { type: Number, required: true },
  roofAreaSqFt: { type: Number, required: true },
  status: { type: String, default: 'New Lead' },
  syncedToGoogleSheets: { type: Boolean, default: false },
  notes: { type: String, default: '' },
  dateCreated: { type: Date, default: Date.now },

  // Assignment & tracking fields
  assignedVendorId: { type: String, default: '' },
  assignedVendorName: { type: String, default: '' },
  assignedInstallerId: { type: String, default: '' },
  assignedInstallerName: { type: String, default: '' },
  installationDate: { type: String, default: '' },
  commissionAmount: { type: Number, default: 0 },

  // ERP Automation fields
  applicationId: { type: String, unique: true, sparse: true },
  subsidyStatus: { type: String, default: 'Pending' },
  paymentTotalCost: { type: Number, default: 0 },
  paymentAdvancePaid: { type: Number, default: 0 },
  paymentRemainingAmount: { type: Number, default: 0 },
  paymentStatus: { type: String, default: 'Pending' },

  documents: {
    aadhaarCard: {
      url: { type: String, default: '' },
      status: { type: String, default: 'Pending' },
      notes: { type: String, default: '' }
    },
    electricBill: {
      url: { type: String, default: '' },
      status: { type: String, default: 'Pending' },
      notes: { type: String, default: '' }
    },
    housePhoto: {
      url: { type: String, default: '' },
      status: { type: String, default: 'Pending' },
      notes: { type: String, default: '' }
    },
    roofPhoto: {
      url: { type: String, default: '' },
      status: { type: String, default: 'Pending' },
      notes: { type: String, default: '' }
    }
  },

  installationProof: {
    beforePhoto: { type: String, default: '' },
    afterPhoto: { type: String, default: '' },
    meterPhoto: { type: String, default: '' }
  }
});

// Avoid OverwriteModelError in development / hot reload
export default mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);
