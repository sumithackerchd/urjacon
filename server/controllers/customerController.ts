import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { dbEngine } from '../database/db';
import Lead from '../models/Lead';
import { sendWhatsAppNotification } from '../services/notificationService';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_solar_jwt_key_2026';

// In-memory OTP storage for simulated mobile verification (Phone -> OTP with expiry)
const otpStore = new Map<string, { otp: string; expires: number }>();

export async function requestCustomerOTP(req: Request, res: Response): Promise<void> {
  try {
    const { phone } = req.body;
    if (!phone) {
      res.status(400).json({ error: 'Customer 10-digit mobile number is required.' });
      return;
    }

    // Clean and validate Indian mobile phone
    const cleanPhone = phone.trim().replace(/\s+/g, '').replace(/^\+91/, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      res.status(400).json({ error: 'Please enter a valid 10-digit Indian phone number starting with 6-9.' });
      return;
    }

    // Check if a customer lead file exists in database with this phone number
    const leads = await dbEngine.getLeads();
    const customerLead = leads.find(l => {
      const dbPhone = l.phone.trim().replace(/\s+/g, '').replace(/^\+91/, '');
      return dbPhone === cleanPhone;
    });

    if (!customerLead) {
      res.status(404).json({ error: 'No active solar plant application found for this phone number. Please apply online first!' });
      return;
    }

    // Generate simulated 6-digit verification code
    const generatedOTP = String(Math.floor(100000 + Math.random() * 900000));
    const expires = Date.now() + 10 * 60 * 1000; // 10 minutes expiry window

    otpStore.set(cleanPhone, { otp: generatedOTP, expires });

    console.log(`\n🔑 [OTP SYSTEM LOG] verification OTP code: ${generatedOTP} for customer ${customerLead.name} (${cleanPhone})`);

    // Simulated SMS/WhatsApp OTP delivery log
    await sendWhatsAppNotification({
      to: cleanPhone,
      customerName: customerLead.name,
      messageType: 'new_lead',
      leadId: customerLead.applicationId
    });

    res.json({
      message: 'OTP verification code dispatched successfully.',
      phone: cleanPhone,
      otp: generatedOTP // Return it directly in the response payload for flawless browser simulation testing!
    });
  } catch (err: any) {
    console.error('Error generating customer OTP:', err);
    res.status(500).json({ error: 'Server connection failed while sending OTP.' });
  }
}

export async function verifyCustomerOTP(req: Request, res: Response): Promise<void> {
  try {
    const { phone, otp } = req.body;
    if (!phone || !otp) {
      res.status(400).json({ error: 'Mobile number and 6-digit OTP code are required.' });
      return;
    }

    const cleanPhone = phone.trim().replace(/\s+/g, '').replace(/^\+91/, '');
    const activeOTP = otpStore.get(cleanPhone);

    if (!activeOTP) {
      res.status(400).json({ error: 'No active OTP verification session found for this mobile number.' });
      return;
    }

    if (Date.now() > activeOTP.expires) {
      otpStore.delete(cleanPhone);
      res.status(400).json({ error: 'Your login OTP verification code has expired. Please request a new code.' });
      return;
    }

    if (activeOTP.otp !== otp.trim()) {
      res.status(400).json({ error: 'Incorrect verification OTP code. Please check and try again.' });
      return;
    }

    // Verify successful: remove OTP code
    otpStore.delete(cleanPhone);

    // Retrieve full customer lead record
    const leads = await dbEngine.getLeads();
    const customerLead = leads.find(l => {
      const dbPhone = l.phone.trim().replace(/\s+/g, '').replace(/^\+91/, '');
      return dbPhone === cleanPhone;
    });

    if (!customerLead) {
      res.status(404).json({ error: 'Associated customer lead record could not be found.' });
      return;
    }

    // Create a secured customer-specific JWT Token
    const customerToken = jwt.sign({
      id: customerLead._id || customerLead.id,
      email: customerLead.email,
      phone: cleanPhone,
      role: 'CUSTOMER',
      name: customerLead.name
    }, JWT_SECRET, { expiresIn: '15d' });

    res.json({
      message: 'Login approved successfully.',
      token: customerToken,
      user: {
        id: customerLead._id || customerLead.id,
        name: customerLead.name,
        email: customerLead.email,
        phone: customerLead.phone,
        role: 'CUSTOMER',
        applicationId: customerLead.applicationId
      }
    });
  } catch (err: any) {
    console.error('Error verifying customer OTP:', err);
    res.status(500).json({ error: 'Failed to verify OTP code.' });
  }
}

export async function getCustomerProfile(req: any, res: Response): Promise<void> {
  try {
    const user = req.user;
    if (!user || user.role !== 'CUSTOMER') {
      res.status(403).json({ error: 'Unauthorized access. Only registered customers can view this profile.' });
      return;
    }

    const LeadModel = Lead as any;
    const lead = await LeadModel.findById(user.id);
    if (!lead) {
      res.status(404).json({ error: 'Solar plant application dossier could not be found.' });
      return;
    }

    res.json(lead.toObject());
  } catch (err: any) {
    console.error('Error fetching customer record:', err);
    res.status(500).json({ error: 'Internal database query failure.' });
  }
}

export async function uploadCustomerDocument(req: any, res: Response): Promise<void> {
  try {
    const user = req.user;
    if (!user || user.role !== 'CUSTOMER') {
      res.status(403).json({ error: 'Unauthorized. Please login with OTP first.' });
      return;
    }

    const { docType, fileBase64 } = req.body;
    if (!docType || !fileBase64) {
      res.status(400).json({ error: 'Missing document category or content payload.' });
      return;
    }

    const allowedCategories = ['aadhaarCard', 'electricBill', 'housePhoto', 'roofPhoto'];
    if (!allowedCategories.includes(docType)) {
      res.status(400).json({ error: `Invalid document type. Allowed types: [${allowedCategories.join(', ')}]` });
      return;
    }

    const LeadModel = Lead as any;
    const lead = await LeadModel.findById(user.id);
    if (!lead) {
      res.status(404).json({ error: 'Solar plant file not found in system ledger.' });
      return;
    }

    // Safely declare subdocument structure
    if (!lead.documents) {
      lead.documents = {
        aadhaarCard: { url: '', status: 'Pending', notes: '' },
        electricBill: { url: '', status: 'Pending', notes: '' },
        housePhoto: { url: '', status: 'Pending', notes: '' },
        roofPhoto: { url: '', status: 'Pending', notes: '' }
      };
    }

    // Direct Base64 database integration (bulletproof offline & sandbox compatibility)
    lead.documents[docType] = {
      url: fileBase64,
      status: 'Pending',
      notes: `Uploaded securely via Portal on ${new Date().toLocaleDateString('en-IN')}`
    };

    // Promote status to "Document Verification" from "New Lead" if first document is uploaded
    if (lead.status === 'New Lead') {
      lead.status = 'Document Verification';
    }

    // Mark modifications
    lead.markModified('documents');
    await lead.save();

    res.json(lead.toObject());
  } catch (err: any) {
    console.error('Error saving uploaded customer document:', err);
    res.status(500).json({ error: 'Database document storage write failed: ' + (err.message || '') });
  }
}
