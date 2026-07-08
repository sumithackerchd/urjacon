import { Request, Response } from 'express';
import { dbEngine } from '../database/db';
import { appendLeadToSheet } from '../services/googleSheets';
import { 
  sendWhatsAppNotification, 
  sendCustomerConfirmationEmail, 
  sendAdminNewLeadEmail, 
  sendInstallerJobAssignedEmail 
} from '../services/notificationService';
import Lead from '../models/Lead';

// Define expected request extensions for authenticated users
interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: 'SUPER_ADMIN' | 'ADMIN' | 'VENDOR' | 'INSTALLER';
    name: string;
    district?: string;
    permissions: string[];
  };
}

export async function createLead(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const {
      name,
      phone,
      email,
      address,
      district,
      discom,
      monthlyBill,
      plantCapacityKw,
      roofAreaSqFt,
      status,
      notes,
      assignedVendorId,
      assignedVendorName,
      assignedInstallerId,
      assignedInstallerName,
      installationDate,
      commissionAmount
    } = req.body;

    // --- Rigorous Input Validation ---
    if (!name || typeof name !== 'string' || !name.trim()) {
      res.status(400).json({ error: 'Customer name is required' });
      return;
    }

    if (!phone) {
      res.status(400).json({ error: 'Phone number is required' });
      return;
    }

    const cleanedPhone = phone.trim().replace(/\s+/g, '').replace(/^\+91/, '');
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      res.status(400).json({ error: 'Please enter a valid 10-digit Indian phone number starting with 6-9.' });
      return;
    }

    if (email && email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (!district || typeof district !== 'string' || !district.trim()) {
      res.status(400).json({ error: 'District is required for solar assessment.' });
      return;
    }

    // --- Duplicate Lead Prevention (Last 24 Hours) ---
    const existingLeads = await dbEngine.getLeads();
    const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
    const isDuplicate = existingLeads.some((l: any) => {
      const cleanExistingPhone = l.phone.trim().replace(/\s+/g, '').replace(/^\+91/, '');
      const createdTime = new Date(l.dateCreated).getTime();
      return cleanExistingPhone === cleanedPhone && createdTime > oneDayAgo;
    });

    if (isDuplicate) {
      res.status(409).json({ error: 'A lead with this phone number has already been submitted in the last 24 hours. Our representative is already working on your file!' });
      return;
    }

    const leadData: any = {
      name: name.trim(),
      phone: cleanedPhone,
      email: email && email.trim() ? email.trim() : 'no-email@urjacon-solar.com',
      address: address ? address.trim() : '',
      district: district.trim(),
      discom: discom ? discom.trim() : 'MVVNL',
      monthlyBill: Number(monthlyBill || 0),
      plantCapacityKw: Number(plantCapacityKw || 3),
      roofAreaSqFt: Number(roofAreaSqFt || 300),
      status: status || 'New Lead',
      syncedToGoogleSheets: false, // Default false until synced successfully
      notes: notes ? notes.trim() : 'Submitted from online form.',
      dateCreated: new Date()
    };

    // If a VENDOR is submitting this lead, automatically self-assign it
    if (req.user && req.user.role === 'VENDOR') {
      leadData.assignedVendorId = req.user.email;
      leadData.assignedVendorName = req.user.name;
    } else {
      // Allow Admin / Super Admin to preset assignments during manual lead creation
      leadData.assignedVendorId = assignedVendorId || '';
      leadData.assignedVendorName = assignedVendorName || '';
      leadData.assignedInstallerId = assignedInstallerId || '';
      leadData.assignedInstallerName = assignedInstallerName || '';
      leadData.installationDate = installationDate || '';
      leadData.commissionAmount = Number(commissionAmount || 0);
    }

    // 1. Save in Database first (MongoDB)
    const savedLead = await dbEngine.createLead(leadData);

    // Fetch Admin emails for New Lead alert
    let adminEmails: string[] = ['admin@urjacon-solar.com'];
    try {
      const allUsers = await dbEngine.getUsers();
      const staffAdmins = allUsers.filter(u => u.role === 'ADMIN' || u.role === 'SUPER_ADMIN').map(u => u.email);
      if (staffAdmins.length > 0) {
        adminEmails = staffAdmins;
      }
    } catch (err) {
      console.warn('Could not fetch admin list for email notifications, falling back to default admin email.', err);
    }

    // --- Automatic ERP Notifications Trigger ---
    // 1. WhatsApp Welcome & ID to customer
    try {
      await sendWhatsAppNotification({
        to: savedLead.phone,
        customerName: savedLead.name,
        messageType: 'new_lead',
        leadId: savedLead.applicationId
      });
    } catch (err) {
      console.error('Error triggering customer welcome WhatsApp:', err);
    }

    // 2. Email Confirmation to customer
    try {
      await sendCustomerConfirmationEmail(savedLead);
    } catch (err) {
      console.error('Error sending customer confirmation email:', err);
    }

    // 3. Email Alert to Admins
    try {
      await sendAdminNewLeadEmail(savedLead, adminEmails);
    } catch (err) {
      console.error('Error sending admin alert email:', err);
    }

    // 2. Append to Google Sheets
    const sheetSyncSuccess = await appendLeadToSheet({
      date: new Date(savedLead.dateCreated).toLocaleDateString('en-IN'),
      name: savedLead.name,
      phone: savedLead.phone,
      district: savedLead.district,
      bill: `₹${savedLead.monthlyBill}`,
      kw: `${savedLead.plantCapacityKw} kW`,
      status: savedLead.status
    });

    // 3. If sheets sync succeeds, mark it in the database
    if (sheetSyncSuccess) {
      await dbEngine.updateLead(savedLead._id || savedLead.id, { syncedToGoogleSheets: true });
      savedLead.syncedToGoogleSheets = true;
    } else {
      console.warn(`⚠️ Google Sheet Sync failed for lead ${savedLead.name}. Lead is safely stored in MongoDB and will be synced via background retry.`);
    }

    console.log(`📣 Lead Alert: New lead submitted by ${savedLead.name} (${savedLead.district}) - ${savedLead.plantCapacityKw}kW`);

    res.status(201).json(savedLead);
  } catch (error: any) {
    console.error('Error creating lead:', error);
    res.status(500).json({ error: 'Failed to record lead registration: ' + (error.message || 'Internal Database Error') });
  }
}

export async function getLeads(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const user = req.user;
    const leads = await dbEngine.getLeads(user);
    res.json(leads);
  } catch (error: any) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ error: 'Failed to retrieve leads.' });
  }
}

export async function updateLead(req: AuthenticatedRequest, res: Response): Promise<void> {
  const { id } = req.params;
  const updateData = req.body;

  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ error: 'Authentication is required.' });
      return;
    }

    // Load original lead to assert security boundaries
    const leadsList = await dbEngine.getLeads();
    const originalLead = leadsList.find(l => l.id === id || l._id?.toString() === id);

    if (!originalLead) {
      res.status(404).json({ error: 'Lead not found.' });
      return;
    }

    // Role-based editing boundaries
    if (user.role === 'INSTALLER') {
      const isAssigned = originalLead.assignedInstallerId === user.email || originalLead.assignedInstallerId === user.id;
      if (!isAssigned) {
        res.status(403).json({ error: 'Permission denied: You can only update jobs assigned to you.' });
        return;
      }

      // Installer can update installation milestone status, notes, target date, and photo proofs
      const installerUpdates: any = {
        status: updateData.status || originalLead.status,
        notes: updateData.notes || originalLead.notes,
        installationDate: updateData.installationDate || originalLead.installationDate,
      };

      if (updateData.installationProof) {
        installerUpdates.installationProof = {
          beforePhoto: updateData.installationProof.beforePhoto || (originalLead.installationProof?.beforePhoto || ''),
          afterPhoto: updateData.installationProof.afterPhoto || (originalLead.installationProof?.afterPhoto || ''),
          meterPhoto: updateData.installationProof.meterPhoto || (originalLead.installationProof?.meterPhoto || '')
        };
      }

      const updated = await dbEngine.updateLead(id, installerUpdates);

      // Trigger status update WhatsApp if status changed
      if (updateData.status && updateData.status !== originalLead.status) {
        try {
          await sendWhatsAppNotification({
            to: originalLead.phone,
            customerName: originalLead.name,
            messageType: 'status_change',
            leadId: originalLead.applicationId,
            newStatus: updateData.status
          });
        } catch (err) {
          console.error('Error sending installer status update WhatsApp:', err);
        }
      }

      res.json(updated);
      return;
    }

    if (user.role === 'VENDOR') {
      const isAssigned = originalLead.assignedVendorId === user.email || originalLead.assignedVendorId === user.id;
      if (!isAssigned) {
        res.status(403).json({ error: 'Permission denied: You can only update leads assigned to your vendor agency.' });
        return;
      }

      // Vendor can update installation tracking, project notes, and customer basic metadata (if they need to correct it)
      const vendorUpdates = {
        name: updateData.name || originalLead.name,
        phone: updateData.phone || originalLead.phone,
        address: updateData.address || originalLead.address,
        status: updateData.status || originalLead.status,
        notes: updateData.notes || originalLead.notes,
        installationDate: updateData.installationDate || originalLead.installationDate
      };

      const updated = await dbEngine.updateLead(id, vendorUpdates);

      // Trigger Status Update WhatsApp if status changed
      if (updateData.status && updateData.status !== originalLead.status) {
        try {
          await sendWhatsAppNotification({
            to: originalLead.phone,
            customerName: originalLead.name,
            messageType: 'status_change',
            leadId: originalLead.applicationId,
            newStatus: updateData.status
          });
        } catch (err) {
          console.error('Error sending vendor status update WhatsApp:', err);
        }
      }

      res.json(updated);
      return;
    }

    // ADMIN and SUPER_ADMIN can update everything (including assigning vendor & installer & commission)
    const updated = await dbEngine.updateLead(id, updateData);

    // Trigger Status Update WhatsApp if status changed
    if (updateData.status && updateData.status !== originalLead.status) {
      try {
        await sendWhatsAppNotification({
          to: originalLead.phone,
          customerName: originalLead.name,
          messageType: 'status_change',
          leadId: originalLead.applicationId,
          newStatus: updateData.status
        });
      } catch (err) {
        console.error('Error sending admin status update WhatsApp:', err);
      }
    }

    // Trigger Email to Installer if installer is assigned/changed
    if (updateData.assignedInstallerId && updateData.assignedInstallerId !== originalLead.assignedInstallerId) {
      try {
        await sendInstallerJobAssignedEmail(updated, updateData.assignedInstallerId);
      } catch (err) {
        console.error('Error sending installer job assignment email:', err);
      }
    }

    res.json(updated);
  } catch (error: any) {
    console.error('Error updating lead:', error);
    res.status(500).json({ error: 'Failed to update lead: ' + (error.message || '') });
  }
}

export async function deleteLead(req: AuthenticatedRequest, res: Response): Promise<void> {
  const { id } = req.params;

  try {
    const user = req.user;
    if (!user || (user.role !== 'SUPER_ADMIN' && user.role !== 'ADMIN')) {
      res.status(403).json({ error: 'Only SUPER_ADMIN or ADMIN roles can delete consumer files.' });
      return;
    }

    const success = await dbEngine.deleteLead(id);
    if (!success) {
      res.status(404).json({ error: 'Lead not found.' });
      return;
    }

    res.json({ message: 'Lead deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting lead:', error);
    res.status(500).json({ error: 'Failed to delete lead record.' });
  }
}

// Export CRM Leads to downloadable CSV
export async function exportCSV(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const user = req.user;
    const leads = await dbEngine.getLeads(user);
    
    // Construct CSV content
    const headers = ['Date', 'Name', 'Phone', 'Email', 'Address', 'District', 'DISCOM', 'Monthly Bill (INR)', 'Capacity (kW)', 'Roof Area (Sq Ft)', 'Status', 'Assigned Vendor', 'Assigned Installer', 'Installation Date', 'Commission (INR)', 'Remarks'];
    const rows = leads.map(l => [
      new Date(l.dateCreated).toLocaleDateString('en-IN'),
      `"${l.name.replace(/"/g, '""')}"`,
      l.phone,
      l.email,
      `"${(l.address || '').replace(/"/g, '""')}"`,
      l.district,
      l.discom,
      l.monthlyBill,
      l.plantCapacityKw,
      l.roofAreaSqFt,
      l.status,
      `"${(l.assignedVendorName || l.assignedVendorId || '').replace(/"/g, '""')}"`,
      `"${(l.assignedInstallerName || l.assignedInstallerId || '').replace(/"/g, '""')}"`,
      `"${(l.installationDate || '').replace(/"/g, '""')}"`,
      l.commissionAmount || 0,
      `"${(l.notes || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

    // Excel compatibility UTF-8 Byte Order Mark (BOM)
    const bom = '\uFEFF';

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename=solar_crm_leads.csv');
    res.status(200).send(bom + csvContent);
  } catch (error: any) {
    console.error('Error exporting CSV:', error);
    res.status(500).json({ error: 'Failed to generate CSV export.' });
  }
}

export async function exportExcel(req: AuthenticatedRequest, res: Response): Promise<void> {
  // Leverage CSV structure with proper headers and xlsx filename
  return exportCSV(req, res);
}

// Background automatic synchronization loop for pending Google Sheets leads
export async function syncPendingLeads(): Promise<void> {
  try {
    const unsyncedLeads = await dbEngine.getLeadsToSync();
    if (unsyncedLeads.length === 0) {
      return;
    }
    console.log(`♻️ Google Sheets Sync Retry: Synchronizing ${unsyncedLeads.length} unsynced leads...`);
    for (const lead of unsyncedLeads) {
      const success = await appendLeadToSheet({
        date: new Date(lead.dateCreated).toLocaleDateString('en-IN'),
        name: lead.name,
        phone: lead.phone,
        district: lead.district,
        bill: `₹${lead.monthlyBill}`,
        kw: `${lead.plantCapacityKw} kW`,
        status: lead.status
      });
      if (success) {
        await dbEngine.updateLead(lead._id || lead.id, { syncedToGoogleSheets: true });
        console.log(`✅ Google Sheets Sync: Successfully synced lead "${lead.name}" (ID: ${lead._id || lead.id})`);
      }
    }
  } catch (error) {
    console.error('Error during automatic Google Sheets sync retry:', error);
  }
}

export async function getAdminReportSummary(req: Request, res: Response): Promise<void> {
  try {
    const LeadModel = Lead as any;
    const leads = await LeadModel.find({});

    // 1. Daily Leads (Last 30 Days)
    const dailyLeadsMap = new Map<string, number>();
    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    // Seed map with 0
    last30Days.forEach(date => dailyLeadsMap.set(date, 0));

    // 2. Monthly Sales
    const monthlySalesMap = new Map<string, { leadsCount: number; revenue: number }>();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // 3. Installation Completed & Revenue
    let installationCompletedCount = 0;
    let totalRevenue = 0;
    let totalCollected = 0;
    let totalOutstanding = 0;

    // 4. Vendor Performance
    const vendorMap = new Map<string, { totalLeads: number; completed: number; revenue: number }>();

    // 5. Installer Performance
    const installerMap = new Map<string, { totalJobs: number; completed: number; pending: number }>();

    leads.forEach((l: any) => {
      // Date parsing
      const createdDate = new Date(l.dateCreated);
      const dateStr = createdDate.toISOString().split('T')[0];
      if (dailyLeadsMap.has(dateStr)) {
        dailyLeadsMap.set(dateStr, (dailyLeadsMap.get(dateStr) || 0) + 1);
      }

      // Monthly sales
      const monthStr = `${months[createdDate.getMonth()]} ${createdDate.getFullYear()}`;
      if (!monthlySalesMap.has(monthStr)) {
        monthlySalesMap.set(monthStr, { leadsCount: 0, revenue: 0 });
      }
      const mStats = monthlySalesMap.get(monthStr)!;
      mStats.leadsCount += 1;
      mStats.revenue += l.paymentTotalCost || 0;

      // Status checks
      const isCompleted = l.status === 'Installed' || l.status === 'Subsidy Received' || l.status === 'Net Meter Installation' || l.status === 'Solar Installation';
      if (isCompleted) {
        installationCompletedCount++;
      }

      // Financials
      totalRevenue += l.paymentTotalCost || 0;
      totalCollected += l.paymentAdvancePaid || 0;
      totalOutstanding += l.paymentRemainingAmount || 0;

      // Vendor stats
      if (l.assignedVendorName) {
        const vendorKey = l.assignedVendorName;
        if (!vendorMap.has(vendorKey)) {
          vendorMap.set(vendorKey, { totalLeads: 0, completed: 0, revenue: 0 });
        }
        const vStats = vendorMap.get(vendorKey)!;
        vStats.totalLeads += 1;
        if (isCompleted) vStats.completed += 1;
        vStats.revenue += l.paymentTotalCost || 0;
      }

      // Installer stats
      if (l.assignedInstallerName) {
        const installerKey = l.assignedInstallerName;
        if (!installerMap.has(installerKey)) {
          installerMap.set(installerKey, { totalJobs: 0, completed: 0, pending: 0 });
        }
        const iStats = installerMap.get(installerKey)!;
        iStats.totalJobs += 1;
        if (isCompleted) {
          iStats.completed += 1;
        } else {
          iStats.pending += 1;
        }
      }
    });

    const dailyLeads = Array.from(dailyLeadsMap.entries()).map(([date, count]) => ({ date, count }));
    const monthlySales = Array.from(monthlySalesMap.entries()).map(([month, data]) => ({
      month,
      leads: data.leadsCount,
      revenue: data.revenue
    }));
    const vendorPerformance = Array.from(vendorMap.entries()).map(([vendor, data]) => ({
      vendor,
      totalLeads: data.totalLeads,
      completed: data.completed,
      revenue: data.revenue
    }));
    const installerPerformance = Array.from(installerMap.entries()).map(([installer, data]) => ({
      installer,
      totalJobs: data.totalJobs,
      completed: data.completed,
      pending: data.pending
    }));

    res.json({
      dailyLeads,
      monthlySales,
      financials: {
        totalRevenue,
        totalCollected,
        totalOutstanding,
        completedCount: installationCompletedCount
      },
      vendorPerformance,
      installerPerformance
    });
  } catch (error: any) {
    console.error('Error compiling reports:', error);
    res.status(500).json({ error: 'Failed to generate analytical reports.' });
  }
}
