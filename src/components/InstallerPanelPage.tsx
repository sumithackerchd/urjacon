import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  KeyRound, ShieldAlert, CheckCircle2, UserCheck, LogOut, Info, Sparkles, 
  Search, Database, Trash2, Eye, PlusCircle, FileText, Download, Briefcase, 
  IndianRupee, Users, UserPlus, Lock, RefreshCw, Calendar, Shield, ClipboardList, CheckSquare, FileCheck
} from 'lucide-react';
import { Lead } from '../types';
import { UP_DISTRICTS } from '../data/solarData';
import ReportsDashboard from './AdminReports';

interface InstallerPanelPageProps {
  leads: Lead[];
  onUpdateStatus: (id: string, newStatus: Lead['status']) => void;
  onUpdateNotes: (id: string, newNotes: string) => void;
  onDeleteLead: (id: string) => void;
  onAddManualLead: (lead: Lead) => void;
  isAdmin: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
}

export default function InstallerPanelPage({
  leads: parentLeads,
  onUpdateStatus,
  onUpdateNotes,
  onDeleteLead: parentOnDeleteLead,
  onAddManualLead,
  isAdmin: parentIsAdmin,
  setIsAdmin: parentSetIsAdmin
}: InstallerPanelPageProps) {
  
  // Authentication & Session state
  const [loginEmail, setLoginEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [userRole, setUserRole] = useState<'SUPER_ADMIN' | 'ADMIN' | 'VENDOR' | 'INSTALLER' | null>(null);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userId, setUserId] = useState('');
  const [assignedDistrict, setAssignedDistrict] = useState('');
  const [token, setToken] = useState('');
  const [mustChangePassword, setMustChangePassword] = useState(false);

  // Forced password change state
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passChangeSuccess, setPassChangeSuccess] = useState('');
  const [passChangeError, setPassChangeError] = useState('');

  // Tab states for dashboard (SUPER_ADMIN/ADMIN see reports, users, leads)
  const [activeTab, setActiveTab] = useState<'leads' | 'users' | 'reports'>('leads');

  // Staff list for Super Admin management and partner dropdowns
  const [staffList, setStaffList] = useState<any[]>([]);
  const [isLoadingStaff, setIsLoadingStaff] = useState(false);

  // Admin User Creation Form State
  const [showUserCreationForm, setShowUserCreationForm] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPhone, setNewUserPhone] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  const [newUserRole, setNewUserRole] = useState<'SUPER_ADMIN' | 'ADMIN' | 'VENDOR' | 'INSTALLER'>('INSTALLER');
  const [newUserDistrict, setNewUserDistrict] = useState('Lucknow');
  const [newUserState, setNewUserState] = useState('Uttar Pradesh');
  const [isCreatingUser, setIsCreatingUser] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState('');

  // Loaded leads from API
  const [localLeadsList, setLocalLeadsList] = useState<any[]>([]);
  const [isLoadingLeads, setIsLoadingLeads] = useState(false);

  // Search & Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [editingNotes, setEditingNotes] = useState('');

  // Assignment states inside selected lead (Admin/Super Admin only)
  const [selectedVendorEmail, setSelectedVendorEmail] = useState('');
  const [selectedInstallerEmail, setSelectedInstallerEmail] = useState('');
  const [assignedCommission, setAssignedCommission] = useState(0);
  const [targetInstallationDate, setTargetInstallationDate] = useState('');
  const [isUpdatingAssignment, setIsUpdatingAssignment] = useState(false);

  // Payments States
  const [paymentTotalCost, setPaymentTotalCost] = useState(0);
  const [paymentAdvancePaid, setPaymentAdvancePaid] = useState(0);
  const [paymentStatus, setPaymentStatus] = useState<'Pending' | 'Partial' | 'Completed'>('Pending');
  const [isUpdatingFinancials, setIsUpdatingFinancials] = useState(false);

  // Document Verification States
  const [docNotesAadhaar, setDocNotesAadhaar] = useState('');
  const [docNotesBill, setDocNotesBill] = useState('');
  const [docNotesHouse, setDocNotesHouse] = useState('');
  const [docNotesRoof, setDocNotesRoof] = useState('');
  const [isUpdatingDocuments, setIsUpdatingDocuments] = useState(false);

  // Installer Photo Proof State
  const [uploadingProofType, setUploadingProofType] = useState<string | null>(null);

  // Manual Lead Creation form state
  const [showManualForm, setShowManualForm] = useState(false);
  const [manualName, setManualName] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [manualEmail, setManualEmail] = useState('');
  const [manualAddress, setManualAddress] = useState('');
  const [manualDistrict, setManualDistrict] = useState('Lucknow');
  const [manualCapacity, setManualCapacity] = useState(3);
  const [manualBill, setManualBill] = useState(3500);

  // Restore session token on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('solar_crm_token');
    const savedUser = localStorage.getItem('solar_crm_user');
    if (savedToken && savedUser) {
      try {
        const u = JSON.parse(savedUser);
        setToken(savedToken);
        setUserRole(u.role);
        setUserName(u.name);
        setUserEmail(u.email);
        setUserId(u.id);
        setAssignedDistrict(u.assignedDistrict || u.district || '');
        setMustChangePassword(!!u.mustChangePassword);
        setIsAuthorized(true);
        if (u.role === 'SUPER_ADMIN' || u.role === 'ADMIN') {
          parentSetIsAdmin(true);
        }
      } catch (err) {
        console.error('Failed to parse saved user session', err);
      }
    }
  }, []);

  // Fetch leads when authorized
  const fetchLeads = async (authToken = token) => {
    if (!authToken) return;
    setIsLoadingLeads(true);
    try {
      const res = await fetch('/api/leads', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setLocalLeadsList(data);
      } else if (res.status === 401 || res.status === 403) {
        handleLogout();
      }
    } catch (err) {
      console.error('Error loading CRM leads:', err);
    } finally {
      setIsLoadingLeads(false);
    }
  };

  // Fetch staff users (SUPER_ADMIN and ADMIN can retrieve)
  const fetchStaff = async (authToken = token) => {
    if (!authToken) return;
    setIsLoadingStaff(true);
    try {
      const res = await fetch('/api/auth/users', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setStaffList(data);
      }
    } catch (err) {
      console.error('Error fetching staff directory:', err);
    } finally {
      setIsLoadingStaff(false);
    }
  };

  useEffect(() => {
    if (isAuthorized) {
      fetchLeads(token);
      if (userRole === 'SUPER_ADMIN' || userRole === 'ADMIN') {
        fetchStaff(token);
      }
    }
  }, [isAuthorized, token, userRole]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !password) {
      setErrorMsg('Please enter both email and security passcode.');
      return;
    }

    setIsLoggingIn(true);
    setErrorMsg('');
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      // Save token and user details to localStorage
      localStorage.setItem('solar_crm_token', data.token);
      localStorage.setItem('solar_crm_user', JSON.stringify(data.user));

      setToken(data.token);
      setUserRole(data.user.role);
      setUserName(data.user.name);
      setUserEmail(data.user.email);
      setUserId(data.user.id);
      setAssignedDistrict(data.user.assignedDistrict || data.user.district || '');
      setMustChangePassword(!!data.user.mustChangePassword);
      setIsAuthorized(true);
      setErrorMsg('');
      setPassword('');

      if (data.user.role === 'SUPER_ADMIN' || data.user.role === 'ADMIN') {
        parentSetIsAdmin(true);
      } else {
        parentSetIsAdmin(false);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Server connection failed.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('solar_crm_token');
    localStorage.removeItem('solar_crm_user');
    setToken('');
    setUserRole(null);
    setUserName('');
    setUserEmail('');
    setUserId('');
    setAssignedDistrict('');
    setIsAuthorized(false);
    parentSetIsAdmin(false);
    setSelectedLead(null);
    setMustChangePassword(false);
  };

  const handleForcePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) {
      setPassChangeError('Please fill out both password fields.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPassChangeError('Passwords do not match.');
      return;
    }
    if (newPassword.length < 6) {
      setPassChangeError('Password must be at least 6 characters long.');
      return;
    }

    setIsChangingPassword(true);
    setPassChangeError('');
    setPassChangeSuccess('');

    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          newPassword
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to update security credentials.');
      }

      setPassChangeSuccess('Your temporary password has been successfully updated!');
      setMustChangePassword(false);
      
      // Update saved user locally so mustChangePassword becomes false
      const savedUser = localStorage.getItem('solar_crm_user');
      if (savedUser) {
        const u = JSON.parse(savedUser);
        u.mustChangePassword = false;
        localStorage.setItem('solar_crm_user', JSON.stringify(u));
      }

      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      setPassChangeError(err.message || 'Error occurred while changing password.');
    } finally {
      setIsChangingPassword(false);
    }
  };

  // Generate a temporary passcode
  const generateTempPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
    let pass = '';
    for (let i = 0; i < 8; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setNewUserPassword(pass);
  };

  const handleCreateUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail || !newUserPassword) {
      alert('Please fill out Name, Email, and Password.');
      return;
    }
    setIsCreatingUser(true);
    setCopiedNotification('');

    try {
      const response = await fetch('/api/auth/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: newUserName,
          email: newUserEmail,
          phone: newUserPhone,
          role: newUserRole,
          password: newUserPassword,
          district: newUserRole === 'INSTALLER' ? newUserDistrict : '',
          state: newUserState
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to create user account.');
      }

      // Prepare copyable notification system message
      const notificationMsg = `Your account created.\nUsername: ${newUserEmail}\nPassword: ${newUserPassword}`;
      setCopiedNotification(notificationMsg);

      // Reset form fields
      setNewUserName('');
      setNewUserEmail('');
      setNewUserPhone('');
      setNewUserPassword('');
      setShowUserCreationForm(false);
      fetchStaff(token); // refresh
      alert('Success: New authorized staff user registered successfully!');
    } catch (err: any) {
      alert(err.message || 'Error creating user account.');
    } finally {
      setIsCreatingUser(false);
    }
  };

  const handleUserStatusChange = async (userId: string, newStatus: 'Active' | 'Blocked' | 'Suspended') => {
    try {
      const response = await fetch(`/api/auth/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (response.ok) {
        fetchStaff(token);
        alert(`Account status updated to ${newStatus}.`);
      } else {
        const d = await response.json();
        alert(d.error || 'Failed to update account status.');
      }
    } catch (err) {
      console.error(err);
      alert('Error updating user status.');
    }
  };

  const handleResetUserPassword = async (userId: string, userEmail: string) => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
    let newPass = 'Reset_';
    for (let i = 0; i < 6; i++) {
      newPass += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    if (!confirm(`Are you sure you want to reset password for user ${userEmail}? A new random password will be generated.`)) {
      return;
    }

    try {
      const response = await fetch(`/api/auth/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ password: newPass, mustChangePassword: true })
      });
      if (response.ok) {
        fetchStaff(token);
        const copyMsg = `Your account password was reset.\nUsername: ${userEmail}\nTemporary Password: ${newPass}`;
        setCopiedNotification(copyMsg);
        alert(`Password successfully reset! Ready-to-send SMS/Email template prepared at the top of page.`);
      } else {
        const d = await response.json();
        alert(d.error || 'Failed to reset password.');
      }
    } catch (err) {
      console.error(err);
      alert('Error resetting password.');
    }
  };

  const handleDeleteUser = async (uId: string, uEmail: string) => {
    if (uEmail === userEmail) {
      alert('You cannot delete your own logged-in account.');
      return;
    }

    if (!confirm(`CRITICAL WARNING: Are you sure you want to permanently delete user ${uEmail}? This action is irreversible.`)) {
      return;
    }

    try {
      const response = await fetch(`/api/auth/users/${uId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        fetchStaff(token);
        alert('User has been deleted from MongoDB Atlas.');
      } else {
        const d = await response.json();
        alert(d.error || 'Failed to delete user.');
      }
    } catch (err) {
      console.error(err);
      alert('Error deleting user.');
    }
  };

  // Assign partners (Vendor & Installer) to leads (Admin/Super Admin only)
  const handleSavePartnerAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;

    setIsUpdatingAssignment(true);
    try {
      const vendorUser = staffList.find(s => s.email === selectedVendorEmail);
      const installerUser = staffList.find(s => s.email === selectedInstallerEmail);

      const updatePayload = {
        assignedVendorId: selectedVendorEmail,
        assignedVendorName: vendorUser ? vendorUser.name : '',
        assignedInstallerId: selectedInstallerEmail,
        assignedInstallerName: installerUser ? installerUser.name : '',
        commissionAmount: Number(assignedCommission || 0),
        installationDate: targetInstallationDate || ''
      };

      const response = await fetch(`/api/leads/${selectedLead._id || selectedLead.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updatePayload)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to update partner assignment.');
      }

      alert('Success: Partner assignments saved successfully in MongoDB.');
      setSelectedLead(data); // update local drawer view
      fetchLeads(token); // refresh parent list
    } catch (err: any) {
      alert(err.message || 'Error saving lead assignments.');
    } finally {
      setIsUpdatingAssignment(false);
    }
  };

  // Installer milestone triggers
  const handleUpdateInstallerMilestone = async (milestoneStatus: string) => {
    if (!selectedLead) return;
    try {
      const response = await fetch(`/api/leads/${selectedLead._id || selectedLead.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: milestoneStatus })
      });
      const data = await response.json();
      if (response.ok) {
        setSelectedLead(data);
        fetchLeads(token);
        alert(`Milestone status updated to: ${milestoneStatus}`);
      } else {
        alert(data.error || 'Failed to update milestone status.');
      }
    } catch (err) {
      console.error(err);
      alert('Connection error while updating milestone.');
    }
  };

  // Add Manual Customer Submit
  const handleAddManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualName || !manualPhone) {
      alert('Please provide at least a customer name and 10-digit Indian phone number.');
      return;
    }

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: manualName,
          phone: manualPhone,
          email: manualEmail || 'no-email@urjacon-solar.com',
          address: manualAddress,
          district: manualDistrict,
          monthlyBill: Number(manualBill || 0),
          plantCapacityKw: Number(manualCapacity || 3),
          roofAreaSqFt: Number(manualCapacity * 100),
          status: 'New Lead',
          notes: userRole === 'VENDOR' ? `Lead registered by Vendor Dealer: ${userName}` : 'Submitted manually from Staff Admin Console.'
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit manual lead');
      }

      alert(`Success: Manual prospect "${data.name}" registered successfully.`);
      
      // Reset manual form fields
      setManualName('');
      setManualPhone('');
      setManualEmail('');
      setManualAddress('');
      setShowManualForm(false);
      
      // Update local state and fetch fresh database leads list
      onAddManualLead(data);
      fetchLeads(token);
    } catch (err: any) {
      alert(err.message || 'Database registration failed.');
    }
  };

  const handleSelectLead = (lead: any) => {
    setSelectedLead(lead);
    setEditingNotes(lead.notes || '');
    setSelectedVendorEmail(lead.assignedVendorId || '');
    setSelectedInstallerEmail(lead.assignedInstallerId || '');
    setAssignedCommission(lead.commissionAmount || 0);
    setTargetInstallationDate(lead.installationDate || '');

    // Initialize financial states
    setPaymentTotalCost(lead.paymentTotalCost || (lead.plantCapacityKw * 55000));
    setPaymentAdvancePaid(lead.paymentAdvancePaid || 0);
    setPaymentStatus(lead.paymentStatus || 'Pending');

    // Initialize document review comments
    setDocNotesAadhaar(lead.documents?.aadhaarCard?.notes || '');
    setDocNotesBill(lead.documents?.electricityBill?.notes || '');
    setDocNotesHouse(lead.documents?.housePhoto?.notes || '');
    setDocNotesRoof(lead.documents?.roofPhoto?.notes || '');
  };

  const handleStatusChange = async (newStatus: string) => {
    if (!selectedLead) return;
    try {
      const res = await fetch(`/api/leads/${selectedLead._id || selectedLead.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        const updated = await res.json();
        setSelectedLead(updated);
        onUpdateStatus(selectedLead._id || selectedLead.id, newStatus as any);
        fetchLeads(token);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    try {
      const res = await fetch(`/api/leads/${selectedLead._id || selectedLead.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ notes: editingNotes })
      });
      if (res.ok) {
        const updated = await res.json();
        setSelectedLead(updated);
        onUpdateNotes(selectedLead._id || selectedLead.id, editingNotes);
        fetchLeads(token);
        alert('Site survey technical comments and feasibility logs saved successfully.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveFinancials = async () => {
    if (!selectedLead) return;
    setIsUpdatingFinancials(true);
    try {
      const remaining = Math.max(0, paymentTotalCost - paymentAdvancePaid);
      const res = await fetch(`/api/leads/${selectedLead._id || selectedLead.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          paymentTotalCost,
          paymentAdvancePaid,
          paymentRemainingAmount: remaining,
          paymentStatus
        })
      });
      if (res.ok) {
        const updated = await res.json();
        setSelectedLead(updated);
        fetchLeads(token);
        alert('Financial ledger and billing details updated successfully.');
      } else {
        alert('Failed to save financial details.');
      }
    } catch (err) {
      console.error(err);
      alert('Error updating payment ledger.');
    } finally {
      setIsUpdatingFinancials(false);
    }
  };

  const handleVerifyDocument = async (docKey: string, status: 'Verified' | 'Rejected') => {
    if (!selectedLead) return;
    setIsUpdatingDocuments(true);
    try {
      let notes = '';
      if (docKey === 'aadhaarCard') notes = docNotesAadhaar;
      else if (docKey === 'electricityBill') notes = docNotesBill;
      else if (docKey === 'housePhoto') notes = docNotesHouse;
      else if (docKey === 'roofPhoto') notes = docNotesRoof;

      const currentDocs = selectedLead.documents || {};
      const targetDoc = currentDocs[docKey] || {};

      const updatedDocs = {
        ...currentDocs,
        [docKey]: {
          ...targetDoc,
          status,
          notes,
          verifiedAt: status === 'Verified' ? new Date().toISOString() : undefined,
          verifiedBy: userName
        }
      };

      const res = await fetch(`/api/leads/${selectedLead._id || selectedLead.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ documents: updatedDocs })
      });

      if (res.ok) {
        const updated = await res.json();
        setSelectedLead(updated);
        fetchLeads(token);
        alert(`Document verification status updated successfully: Document marked as ${status}.`);
      } else {
        alert('Failed to update document verification status.');
      }
    } catch (err) {
      console.error(err);
      alert('Error saving document verification audit.');
    } finally {
      setIsUpdatingDocuments(false);
    }
  };

  const handleInstallerUploadProof = async (e: React.ChangeEvent<HTMLInputElement>, proofKey: 'beforePhoto' | 'afterPhoto' | 'meterPhoto') => {
    if (!selectedLead || !e.target.files?.[0]) return;
    const file = e.target.files[0];
    if (file.size > 4 * 1024 * 1024) {
      alert('Please select a file smaller than 4MB.');
      return;
    }

    setUploadingProofType(proofKey);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;

        const currentProofs = selectedLead.installationProof || {};
        const updatedProofs = {
          ...currentProofs,
          [proofKey]: {
            url: base64String,
            uploadedAt: new Date().toISOString(),
            fileName: file.name
          }
        };

        const res = await fetch(`/api/leads/${selectedLead._id || selectedLead.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ installationProof: updatedProofs })
        });

        if (res.ok) {
          const updated = await res.json();
          setSelectedLead(updated);
          fetchLeads(token);
          alert(`Success: Installation proof [${proofKey}] uploaded and saved successfully.`);
        } else {
          alert('Failed to upload proof photo to CRM.');
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
      alert('Error processing file.');
    } finally {
      setUploadingProofType(null);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm('Are you sure you want to delete this customer record? This will erase their lead history.')) {
      return;
    }
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        parentOnDeleteLead(id);
        fetchLeads(token);
        setSelectedLead(null);
        alert('Customer record removed from MongoDB database.');
      } else {
        const d = await res.json();
        alert(d.error || 'Failed to delete lead.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // --- Dynamic Stats Computations ---
  // If vendor, only use assigned leads list for calculations
  const myLeads = localLeadsList;

  const totalLeads = myLeads.length;
  const todayStart = new Date().setHours(0, 0, 0, 0);
  const todayLeadsCount = myLeads.filter(l => new Date(l.dateCreated).getTime() >= todayStart).length;
  
  const pendingCustomers = myLeads.filter(l => 
    l.status === 'New Lead' || l.status === 'Contacted' || l.status === 'Site Survey' || l.status === 'Installation Pending'
  ).length;

  const completedProjects = myLeads.filter(l => l.status === 'Completed').length;
  const totalKwRequested = myLeads.reduce((acc, curr) => acc + (curr.plantCapacityKw || 0), 0);
  const expectedRevenue = myLeads.reduce((acc, curr) => acc + (curr.plantCapacityKw * 55000 || 0), 0);

  // Vendor commission computation
  const totalAccruedCommission = myLeads.reduce((acc, curr) => acc + (Number(curr.commissionAmount) || 0), 0);

  // Search filter
  const filteredLeads = myLeads.filter((lead) => {
    const query = searchTerm.toLowerCase();
    const matchesSearch = 
      lead.name.toLowerCase().includes(query) ||
      lead.phone.includes(query) ||
      lead.district.toLowerCase().includes(query) ||
      (lead.discom && lead.discom.toLowerCase().includes(query)) ||
      (lead.email && lead.email.toLowerCase().includes(query)) ||
      (lead.applicationId && lead.applicationId.toLowerCase().includes(query)) ||
      (lead.id && lead.id.toLowerCase().includes(query)) ||
      (lead._id && lead._id.toLowerCase().includes(query));

    if (statusFilter === 'All') return matchesSearch;
    return matchesSearch && lead.status === statusFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      
      <AnimatePresence mode="wait">
        
        {/* Case 0: Force password change on first login */}
        {isAuthorized && mustChangePassword ? (
          <motion.div
            key="force-password-change"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="max-w-md mx-auto bg-white dark:bg-slate-950 p-8 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-xl space-y-6 text-left"
          >
            <div className="text-center space-y-2">
              <span className="p-3 bg-amber-100 dark:bg-amber-400/10 rounded-2xl inline-block">
                <Lock className="h-6 w-6 text-amber-500" />
              </span>
              <h2 className="font-display font-black text-xl text-slate-900 dark:text-white">
                Update Temporary Credentials
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                For administrative compliance, you must replace your temporary staff password before accessing your workspace console.
              </p>
            </div>

            <form onSubmit={handleForcePasswordChange} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase font-mono">
                  New Secure Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="Enter secure password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-3 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase font-mono">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-3 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              {passChangeError && (
                <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/30 rounded-xl text-[11px] font-semibold flex items-center gap-1.5">
                  <ShieldAlert className="h-4 w-4" /> {passChangeError}
                </div>
              )}

              <button
                type="submit"
                disabled={isChangingPassword}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-3 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                {isChangingPassword ? 'Saving Password...' : 'Apply Security Password'}
              </button>
            </form>

            <div className="text-center">
              <button
                onClick={handleLogout}
                className="text-[10px] text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 underline"
              >
                Cancel & Logout Session
              </button>
            </div>
          </motion.div>
        ) : !isAuthorized ? (
          
          /* Case A: Authorization / Login Gateway */
          <motion.div
            key="login-gateway"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="max-w-md mx-auto"
          >
            <div className="text-center mb-8">
              <span className="bg-amber-100 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-700 dark:text-[#FFD21F] text-[10px] sm:text-xs px-3 py-1.5 rounded-full font-black uppercase tracking-widest inline-flex items-center gap-1">
                <KeyRound className="h-4 w-4" /> Urjacon Secures v3.8
              </span>
              <h2 className="font-display font-black text-2.5xl sm:text-3.5xl text-slate-900 dark:text-white mt-4 tracking-tight leading-none">
                Empanelled Certified Console
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-2 max-w-lg mx-auto leading-relaxed font-semibold">
                Provide your credentials below to access lead metrics, record feasibility checks, and update consumer statuses live in MongoDB & Google Sheets.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 items-stretch bg-slate-50 dark:bg-slate-950/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-850 shadow-sm">
              
              <form onSubmit={handleLogin} className="space-y-4 text-left">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase font-mono">
                    Staff Email Address
                  </label>
                  <input
                    id="installer-email"
                    type="email"
                    required
                    placeholder="Enter email address"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3.5 py-3 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase font-mono">
                    Security Passcode
                  </label>
                  <input
                    id="installer-pass"
                    type="password"
                    placeholder="Enter security passcode"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3.5 py-3 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/30 rounded-xl text-[11px] text-red-600 dark:text-red-400 flex items-center gap-2">
                    <ShieldAlert className="h-4.5 w-4.5 text-red-500 dark:text-red-400 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="space-y-2.5 pt-2">
                  <button
                    type="submit"
                    disabled={isLoggingIn}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isLoggingIn ? 'Verifying Secures...' : 'Authorize Console'} <UserCheck className="h-4.5 w-4.5" />
                  </button>
                </div>
              </form>

            </div>
          </motion.div>
        ) : (
          
          /* Case B: Authorized Workspace Panel */
          <motion.div
            key="dashboard-workspace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-7xl mx-auto space-y-8 relative z-10 text-left"
          >
            
            {/* Logged in Welcome Banner */}
            <div className="bg-slate-100 dark:bg-slate-950/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs text-slate-600 dark:text-slate-300 font-semibold">
                  Logged in as <strong className="text-orange-600 dark:text-amber-400">{userName} ({userRole === 'SUPER_ADMIN' ? 'Super Admin' : userRole === 'ADMIN' ? 'Admin Officer' : userRole === 'VENDOR' ? 'Empanelled Vendor' : `${assignedDistrict} Division Installer`})</strong>
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                 {(userRole === 'SUPER_ADMIN' || userRole === 'ADMIN') && (
                  <div className="flex bg-slate-200 dark:bg-slate-900 rounded-xl p-1 gap-1">
                    <button
                      onClick={() => setActiveTab('leads')}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase transition-all ${activeTab === 'leads' ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
                    >
                      Leads CRM
                    </button>
                    {userRole === 'SUPER_ADMIN' && (
                      <button
                        onClick={() => setActiveTab('users')}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase transition-all ${activeTab === 'users' ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
                      >
                        Manage Users
                      </button>
                    )}
                    <button
                      onClick={() => setActiveTab('reports')}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase transition-all ${activeTab === 'reports' ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
                    >
                      Analytical Reports
                    </button>
                  </div>
                )}
                
                <button
                  onClick={handleLogout}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 hover:dark:text-white hover:border-slate-300 dark:hover:border-slate-700 px-4 py-2 rounded-xl text-xs font-bold font-mono tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                >
                  Logout Session <LogOut className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                </button>
              </div>
            </div>

            {/* Email/SMS Notification Success Area */}
            {copiedNotification && (
              <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
                <div className="space-y-1">
                  <span className="font-mono uppercase font-extrabold text-[10px] bg-amber-500 text-slate-950 px-2 py-0.5 rounded">EMAIL/SMS READY</span>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1">Ready-to-send credentials prepared:</p>
                  <pre className="font-mono text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900/50 p-2.5 rounded-lg mt-1 border border-slate-200 dark:border-slate-800">
                    {copiedNotification}
                  </pre>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(copiedNotification);
                    alert('Message copied to clipboard! You can paste and send directly.');
                  }}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-4 py-2 rounded-xl font-bold font-mono uppercase text-[10px] self-end sm:self-auto cursor-pointer shadow"
                >
                  Copy Message
                </button>
              </div>
            )}

            {/* Active Render Switch: Leads tab vs Users tab vs Reports tab */}
            {activeTab === 'reports' && (userRole === 'SUPER_ADMIN' || userRole === 'ADMIN') ? (
              <ReportsDashboard token={token} />
            ) : activeTab === 'users' && userRole === 'SUPER_ADMIN' ? (
              
              /* USER MANAGEMENT PANEL SCREEN (SUPER_ADMIN ONLY) */
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <span className="bg-sky-100 dark:bg-sky-400/10 border border-sky-200 dark:border-sky-400/20 text-sky-700 dark:text-sky-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                      <Users className="h-4 w-4" /> SUPER ADMIN CONTROL GATEWAY
                    </span>
                    <h2 className="font-display font-black text-2.5xl md:text-3.5xl text-slate-900 dark:text-white mt-3 tracking-tight leading-none">
                      Manage Authorized Accounts
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1.5 font-semibold">
                      Register new staff members, dealers, field engineers, reset temporary passwords, or block credentials.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowUserCreationForm(!showUserCreationForm)}
                    className="bg-sky-600 hover:bg-sky-700 text-white px-5 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                  >
                    <UserPlus className="h-4 w-4" /> Add New User
                  </button>
                </div>

                {/* Create User Drawer Form inside Super Admin Panel */}
                <AnimatePresence>
                  {showUserCreationForm && (
                    <motion.form
                      onSubmit={handleCreateUserSubmit}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl space-y-4 overflow-hidden shadow-sm text-left"
                    >
                      <h4 className="text-xs font-black uppercase tracking-wider text-sky-600 dark:text-sky-400 font-mono">Create New Authorized Staff Account</h4>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Full Name</label>
                          <input
                            type="text"
                            required
                            placeholder="E.g. Amit Solar"
                            value={newUserName}
                            onChange={(e) => setNewUserName(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Staff Email (Username)</label>
                          <input
                            type="email"
                            required
                            placeholder="E.g. amit@solar.com"
                            value={newUserEmail}
                            onChange={(e) => setNewUserEmail(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Mobile Number</label>
                          <input
                            type="text"
                            placeholder="Mobile phone number"
                            value={newUserPhone}
                            onChange={(e) => setNewUserPhone(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Role Access</label>
                          <select
                            value={newUserRole}
                            onChange={(e) => setNewUserRole(e.target.value as any)}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none font-bold"
                          >
                            <option value="SUPER_ADMIN">SUPER ADMIN</option>
                            <option value="ADMIN">ADMIN</option>
                            <option value="VENDOR">VENDOR / DEALER</option>
                            <option value="INSTALLER">INSTALLER</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Assigned Division / District</label>
                          <select
                            value={newUserDistrict}
                            onChange={(e) => setNewUserDistrict(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          >
                            {UP_DISTRICTS.map((d, i) => (
                              <option key={i} value={d.name}>{d.name}</option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">State</label>
                          <input
                            type="text"
                            value={newUserState}
                            onChange={(e) => setNewUserState(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              required
                              placeholder="Password"
                              value={newUserPassword}
                              onChange={(e) => setNewUserPassword(e.target.value)}
                              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none font-mono font-bold"
                            />
                            <button
                              type="button"
                              onClick={generateTempPassword}
                              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-4 rounded-xl text-xs uppercase cursor-pointer flex-shrink-0"
                            >
                              Generate
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end gap-3 pt-2">
                        <button
                          type="button"
                          disabled={isCreatingUser}
                          onClick={() => setShowUserCreationForm(false)}
                          className="px-4 py-2 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-xl text-xs font-bold cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isCreatingUser}
                          className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-xl text-xs cursor-pointer disabled:opacity-50"
                        >
                          {isCreatingUser ? 'Registering...' : 'Register User Account'}
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Staff directory list table */}
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-850 rounded-xl bg-white dark:bg-slate-950">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-850 text-[10px] text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider font-bold">
                        <th className="p-4">Name & Email</th>
                        <th className="p-4">Phone</th>
                        <th className="p-4">System Role</th>
                        <th className="p-4">District / Territory</th>
                        <th className="p-4">Account Status</th>
                        <th className="p-4 text-right">Actions Operations</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-850 text-xs text-slate-700 dark:text-slate-300">
                      {isLoadingStaff ? (
                        <tr>
                          <td colSpan={6} className="p-12 text-center text-slate-400 dark:text-slate-500 font-mono italic">
                            Loading system directory records...
                          </td>
                        </tr>
                      ) : staffList.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="p-8 text-center text-slate-400 dark:text-slate-500 font-mono italic">
                            No other authorized staff user records found.
                          </td>
                        </tr>
                      ) : (
                        staffList.map((st) => (
                          <tr key={st._id || st.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/40 transition-colors">
                            <td className="p-4">
                              <span className="font-bold text-slate-900 dark:text-white block">{st.name}</span>
                              <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-mono">{st.email}</span>
                            </td>
                            <td className="p-4 font-mono font-semibold">{st.phone || 'N/A'}</td>
                            <td className="p-4">
                              <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold font-mono ${
                                st.role === 'SUPER_ADMIN'
                                  ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-500/20'
                                  : st.role === 'ADMIN'
                                  ? 'bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-500/20'
                                  : st.role === 'VENDOR'
                                  ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-[#00C853] border border-emerald-100 dark:border-emerald-500/20'
                                  : 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-500/20'
                              }`}>
                                {st.role}
                              </span>
                            </td>
                            <td className="p-4 font-semibold text-slate-800 dark:text-slate-300">
                              {st.district ? `${st.district}, ${st.state || 'UP'}` : 'Global Territory'}
                            </td>
                            <td className="p-4">
                              <select
                                value={st.status || 'Active'}
                                onChange={(e) => handleUserStatusChange(st._id || st.id, e.target.value as any)}
                                className={`p-1.5 rounded-lg text-[11px] font-bold border ${
                                  st.status === 'Blocked'
                                    ? 'bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 border-red-200'
                                    : st.status === 'Suspended'
                                    ? 'bg-orange-50 dark:bg-orange-950 text-orange-600 dark:text-orange-400 border-orange-200'
                                    : 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border-emerald-200'
                                }`}
                              >
                                <option value="Active">Active</option>
                                <option value="Blocked">Blocked</option>
                                <option value="Suspended">Suspended</option>
                              </select>
                            </td>
                            <td className="p-4 text-right space-x-2">
                              <button
                                onClick={() => handleResetUserPassword(st._id || st.id, st.email)}
                                title="Reset User Password"
                                className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 rounded-lg cursor-pointer inline-flex items-center shadow-sm"
                              >
                                <RefreshCw className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteUser(st._id || st.id, st.email)}
                                title="Delete Staff User"
                                className="p-2 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/30 text-red-600 dark:text-red-400 hover:text-white hover:bg-red-600 rounded-lg cursor-pointer inline-flex items-center"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              
              /* LEADS METRICS & CRM WORKFLOW SCREEN (ADMINS / VENDORS / INSTALLERS) */
              <div className="space-y-8">
                
                {/* Dashboard Header and action row */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <span className="bg-blue-100 dark:bg-blue-400/10 border border-blue-200 dark:border-blue-400/20 text-blue-700 dark:text-blue-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                      <Database className="h-4 w-4" /> Live MongoDB Atlas CRM Node
                    </span>
                    <h2 className="font-display font-black text-2.5xl md:text-3.5xl text-slate-900 dark:text-white mt-3 tracking-tight leading-none">
                      {userRole === 'VENDOR' ? 'My Solar Customers' : userRole === 'INSTALLER' ? 'My Assigned Installation Jobs' : 'Inquiries & Construction Leads'}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1.5 font-semibold">
                      {userRole === 'VENDOR' ? 'Register solar prospects, track physical structure milestones, and audit active Aadhaar DBT clearings.' : userRole === 'INSTALLER' ? 'See customer files assigned to you. Perform surveys and submit instant process completion updates.' : 'Manage site survey appointments, assign empanelled vendors, and track DBT grants.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 w-full md:w-auto">
                    {(userRole === 'SUPER_ADMIN' || userRole === 'ADMIN' || userRole === 'VENDOR') && (
                      <>
                        <a
                          href={`/api/leads/export/xlsx?token=${token}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 cursor-pointer w-full sm:w-auto justify-center"
                        >
                          <Download className="h-4 w-4" /> Download Excel
                        </a>
                        <a
                          href={`/api/leads/export/csv?token=${token}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 cursor-pointer w-full sm:w-auto justify-center"
                        >
                          <FileText className="h-4 w-4" /> Export CSV
                        </a>
                      </>
                    )}

                    {(userRole === 'SUPER_ADMIN' || userRole === 'ADMIN' || userRole === 'VENDOR') && (
                      <button
                        onClick={() => setShowManualForm(!showManualForm)}
                        className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 cursor-pointer w-full sm:w-auto justify-center"
                      >
                        <PlusCircle className="h-4 w-4" /> Log New Lead
                      </button>
                    )}
                  </div>
                </div>

                {/* Interactive Manual Creation Form Drawer/Block */}
                <AnimatePresence>
                  {showManualForm && (
                    <motion.form
                      onSubmit={handleAddManualSubmit}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl space-y-4 overflow-hidden shadow-sm text-left"
                    >
                      <h4 className="text-xs font-black uppercase tracking-wider text-orange-600 dark:text-amber-400 font-mono">Manual Customer Registration</h4>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Name</label>
                          <input
                            type="text"
                            required
                            placeholder="E.g. Vivek Mishra"
                            value={manualName}
                            onChange={(e) => setManualName(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Phone Number</label>
                          <input
                            type="text"
                            required
                            placeholder="10-digit number"
                            value={manualPhone}
                            onChange={(e) => setManualPhone(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Email Address</label>
                          <input
                            type="email"
                            placeholder="E.g. customer@gmail.com"
                            value={manualEmail}
                            onChange={(e) => setManualEmail(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">UP District</label>
                          <select
                            value={manualDistrict}
                            onChange={(e) => setManualDistrict(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          >
                            {UP_DISTRICTS.map((d, i) => (
                              <option key={i} value={d.name}>{d.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Full Physical Address</label>
                          <input
                            type="text"
                            placeholder="House no, Street name, City"
                            value={manualAddress}
                            onChange={(e) => setManualAddress(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase font-mono">Electricity Bill Amount (₹)</label>
                          <input
                            type="number"
                            value={manualBill}
                            onChange={(e) => setManualBill(Number(e.target.value))}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase font-mono">Capacity Requested (kW)</label>
                          <input
                            type="number"
                            min="1"
                            max="50"
                            value={manualCapacity}
                            onChange={(e) => setManualCapacity(Number(e.target.value))}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowManualForm(false)}
                          className="px-4 py-2 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-xl text-xs font-bold cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 bg-[#00C853] text-white font-bold rounded-xl text-xs cursor-pointer"
                        >
                          Save Lead
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Core Stats Section widgets */}
                <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 text-center">
                  
                  <div className="bg-white dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-850 shadow-sm flex flex-col justify-between">
                    <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">Total Leads</span>
                    <span className="text-2.5xl font-mono font-black text-slate-900 dark:text-white block">{totalLeads}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-semibold block">All-time recorded</span>
                  </div>

                  <div className="bg-white dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-850 shadow-sm flex flex-col justify-between">
                    <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">Today's Leads</span>
                    <span className="text-2.5xl font-mono font-black text-amber-500 block">{todayLeadsCount}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-semibold block">Logged today</span>
                  </div>

                  <div className="bg-white dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-850 shadow-sm flex flex-col justify-between">
                    <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">Pending Projects</span>
                    <span className="text-2.5xl font-mono font-black text-orange-500 block">{pendingCustomers}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-semibold block">Under verification</span>
                  </div>

                  <div className="bg-white dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-850 shadow-sm flex flex-col justify-between">
                    <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">Completed Sites</span>
                    <span className="text-2.5xl font-mono font-black text-emerald-600 dark:text-emerald-400 block">{completedProjects}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-semibold block">Grid synchronised</span>
                  </div>

                  {userRole === 'VENDOR' ? (
                    <div className="bg-white dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-850 shadow-sm flex flex-col justify-between col-span-2 ring-2 ring-emerald-500/20">
                      <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-1 font-black">Accrued Commission</span>
                      <span className="text-2.5xl font-mono font-black text-[#00C853] block">₹{totalAccruedCommission.toLocaleString('en-IN')}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-semibold block">Authorized payouts of assigned leads</span>
                    </div>
                  ) : (
                    <>
                      <div className="bg-white dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-850 shadow-sm flex flex-col justify-between">
                        <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">Total Capacity</span>
                        <span className="text-2.5xl font-mono font-black text-blue-500 block">{totalKwRequested} kW</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-semibold block">Total capacity load</span>
                      </div>

                      <div className="bg-white dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-850 shadow-sm flex flex-col justify-between">
                        <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">Est. Revenue</span>
                        <span className="text-lg font-mono font-black text-slate-900 dark:text-white block mt-1">₹{expectedRevenue.toLocaleString('en-IN')}</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-semibold block">Estimated setup cost</span>
                      </div>
                    </>
                  )}

                </div>

                {/* Interactive Filters & Search bar */}
                <div className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-850 space-y-6 shadow-sm">
                  
                  <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
                    
                    {/* Search */}
                    <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 rounded-xl flex-1">
                      <Search className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                      <input
                        type="text"
                        placeholder="Search by consumer name, phone, district, or DISCOM..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-transparent border-none w-full text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
                      />
                    </div>

                    {/* Status Dropdown */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider hidden sm:inline">Status:</span>
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl text-xs text-slate-800 dark:text-slate-200 focus:outline-none font-semibold"
                      >
                        <option value="All">All Statuses</option>
                        <option value="New Lead">New Lead</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Site Survey">Site Survey</option>
                        <option value="Survey Done">Survey Done</option>
                        <option value="Material Delivered">Material Delivered</option>
                        <option value="Installation Started">Installation Started</option>
                        <option value="Completed">Completed</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </div>

                  </div>

                  {/* CRM Leads Table layout */}
                  <div className="overflow-x-auto border border-slate-200 dark:border-slate-850 rounded-xl bg-white dark:bg-slate-950">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-850 text-[10px] text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider font-bold">
                          <th className="p-4">Consumer Details</th>
                          <th className="p-4">UP District & DISCOM</th>
                          <th className="p-4">Capacity Load</th>
                          <th className="p-4">Process Status</th>
                          {userRole === 'VENDOR' && <th className="p-4 font-mono">Commission</th>}
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-850 text-xs text-slate-700 dark:text-slate-300">
                        {isLoadingLeads ? (
                          <tr>
                            <td colSpan={6} className="p-12 text-center text-slate-400 dark:text-slate-500 font-mono italic">
                              Synchronizing live CRM nodes...
                            </td>
                          </tr>
                        ) : filteredLeads.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="p-8 text-center text-slate-400 dark:text-slate-500 font-mono italic">
                              No prospective leads matching current criteria.
                            </td>
                          </tr>
                        ) : (
                          filteredLeads.map((lead) => (
                            <tr key={lead._id || lead.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/40 transition-colors">
                              <td className="p-4">
                                <span className="font-bold text-slate-900 dark:text-white block">{lead.name}</span>
                                <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-mono">{lead.phone} | {lead.email}</span>
                              </td>
                              <td className="p-4">
                                <span className="font-semibold block text-slate-800 dark:text-slate-200">{lead.district}</span>
                                <span className="text-[9px] bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-700 dark:text-[#FFD21F] font-mono px-2 py-0.5 rounded uppercase mt-0.5 inline-block font-bold">
                                  {lead.discom}
                                </span>
                              </td>
                              <td className="p-4 font-mono font-bold text-slate-800 dark:text-slate-100">
                                {lead.plantCapacityKw} kW
                                <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-semibold">~{lead.roofAreaSqFt} Sq Ft</span>
                              </td>
                              <td className="p-4">
                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold font-mono ${
                                  lead.status === 'Completed'
                                    ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-[#00C853] border border-emerald-100 dark:border-emerald-500/20'
                                    : lead.status === 'Site Survey' || lead.status === 'Survey Done'
                                    ? 'bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-500/20'
                                    : lead.status === 'Installation Pending' || lead.status === 'Material Delivered' || lead.status === 'Installation Started'
                                    ? 'bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-100 dark:border-orange-500/20'
                                    : lead.status === 'New Lead'
                                    ? 'bg-amber-50 dark:bg-amber-400/10 text-amber-700 dark:text-[#FFD21F] border border-amber-100 dark:border-amber-500/20'
                                    : lead.status === 'Rejected'
                                    ? 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-500/20'
                                    : 'bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400'
                                }`}>
                                  {lead.status}
                                </span>
                              </td>
                              {userRole === 'VENDOR' && (
                                <td className="p-4 font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
                                  ₹{(lead.commissionAmount || 0).toLocaleString('en-IN')}
                                </td>
                              )}
                              <td className="p-4 text-right space-x-2">
                                <button
                                  onClick={() => handleSelectLead(lead)}
                                  className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-880 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg cursor-pointer inline-flex items-center shadow-sm"
                                >
                                  <Eye className="h-3.5 w-3.5" />
                                </button>
                                {(userRole === 'SUPER_ADMIN' || userRole === 'ADMIN') && (
                                  <button
                                    onClick={() => handleDeleteLead(lead._id || lead.id)}
                                    className="p-2 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/30 text-red-600 dark:text-red-400 hover:text-white hover:bg-red-600 dark:hover:bg-red-900/40 rounded-lg cursor-pointer inline-flex items-center"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                </div>

                {/* Customer Status detail editor drawer */}
                <AnimatePresence>
                  {selectedLead && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-6 rounded-3xl space-y-6 shadow-sm text-left"
                    >
                      <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-850">
                        <div>
                          <h4 className="font-display font-black text-slate-900 dark:text-white text-lg">Consumer Details View</h4>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">Lead ID: {selectedLead._id || selectedLead.id}</span>
                        </div>
                        <button
                          onClick={() => setSelectedLead(null)}
                          className="text-xs font-mono font-bold text-slate-500 hover:text-slate-850 dark:hover:text-white cursor-pointer"
                        >
                          Close [X]
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        
                        {/* Column 1: Client Metadata */}
                        <div className="space-y-2 text-xs">
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 block uppercase">Registration Details</span>
                          <p><strong>Name:</strong> {selectedLead.name}</p>
                          <p><strong>Phone:</strong> {selectedLead.phone}</p>
                          <p><strong>Email:</strong> {selectedLead.email}</p>
                          <p><strong>Address:</strong> {selectedLead.address || 'Not Provided'}</p>
                          <p><strong>Created:</strong> {new Date(selectedLead.dateCreated).toLocaleString()}</p>
                          
                          <div className="pt-2">
                            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 block uppercase">Partner Information</span>
                            <p><strong>Assigned Vendor:</strong> {selectedLead.assignedVendorName || selectedLead.assignedVendorId || 'None assigned'}</p>
                            <p><strong>Assigned Installer:</strong> {selectedLead.assignedInstallerName || selectedLead.assignedInstallerId || 'None assigned'}</p>
                            <p><strong>Target Installation Date:</strong> {selectedLead.installationDate || 'Not scheduled'}</p>
                          </div>
                        </div>

                        {/* Column 2: System sizing */}
                        <div className="space-y-2 text-xs">
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 block uppercase">Solar System Specification</span>
                          <p><strong>Recommended solar system:</strong> {selectedLead.plantCapacityKw}KW Rooftop Solar Recommended</p>
                          <p><strong>Required System Size:</strong> {selectedLead.plantCapacityKw} kW</p>
                          <p><strong>UP District:</strong> {selectedLead.district}</p>
                          <p><strong>DISCOM Unit:</strong> {selectedLead.discom}</p>
                          <p><strong>Rooftop Area:</strong> {selectedLead.roofAreaSqFt} Sq Ft</p>
                          <p><strong>Monthly Electricity Bill:</strong> ₹{selectedLead.monthlyBill?.toLocaleString('en-IN')}</p>
                        </div>

                        {/* Column 3: Actions & updates depending on Roles */}
                        <div className="space-y-3">
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 block uppercase">Technical Workflow Updates</span>
                          
                          {userRole === 'INSTALLER' ? (
                            
                            /* INSTALLER INTERFACE SPECIFIC ACTIONS WITH FILE PROOF UPLOADS */
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <p className="text-[11px] text-slate-500 font-semibold uppercase font-mono tracking-wider">Update installation milestone:</p>
                                <div className="grid grid-cols-2 gap-2">
                                  <button
                                    onClick={() => handleUpdateInstallerMilestone('Survey Done')}
                                    className={`p-2 rounded-xl text-[10px] font-extrabold uppercase transition-all flex items-center justify-center gap-1 cursor-pointer border ${selectedLead.status === 'Survey Done' ? 'bg-purple-600 text-white' : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800'}`}
                                  >
                                    <ClipboardList className="h-3 w-3" /> Survey Done
                                  </button>
                                  <button
                                    onClick={() => handleUpdateInstallerMilestone('Material Delivered')}
                                    className={`p-2 rounded-xl text-[10px] font-extrabold uppercase transition-all flex items-center justify-center gap-1 cursor-pointer border ${selectedLead.status === 'Material Delivered' ? 'bg-orange-500 text-white' : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800'}`}
                                  >
                                    <Briefcase className="h-3 w-3" /> Material Delivered
                                  </button>
                                  <button
                                    onClick={() => handleUpdateInstallerMilestone('Installation Started')}
                                    className={`p-2 rounded-xl text-[10px] font-extrabold uppercase transition-all flex items-center justify-center gap-1 cursor-pointer border ${selectedLead.status === 'Installation Started' ? 'bg-amber-500 text-slate-950' : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800'}`}
                                  >
                                    <RefreshCw className="h-3 w-3" /> Commenced
                                  </button>
                                  <button
                                    onClick={() => handleUpdateInstallerMilestone('Completed')}
                                    className={`p-2 rounded-xl text-[10px] font-extrabold uppercase transition-all flex items-center justify-center gap-1 cursor-pointer border ${selectedLead.status === 'Completed' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800'}`}
                                  >
                                    <CheckSquare className="h-3 w-3" /> Completed
                                  </button>
                                </div>
                              </div>

                              <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                                <p className="text-[11px] text-slate-500 font-semibold uppercase font-mono tracking-wider">Required Physical Construction Proofs:</p>
                                
                                {[
                                  { key: 'beforePhoto', label: '1. Pre-Installation / Site Survey Photo' },
                                  { key: 'afterPhoto', label: '2. Post-Installation Work Completed Photo' },
                                  { key: 'meterPhoto', label: '3. Net-Meter Activation verification' }
                                ].map((proof) => {
                                  const pr = selectedLead.installationProof?.[proof.key];
                                  return (
                                    <div key={proof.key} className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-200 dark:border-slate-800/80 space-y-2">
                                      <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 block">{proof.label}</span>
                                        {pr?.url ? (
                                          <span className="bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-[#00C853] text-[8px] font-black px-1.5 py-0.5 rounded uppercase font-mono">Uploaded</span>
                                        ) : (
                                          <span className="bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-[#FFD21F] text-[8px] font-black px-1.5 py-0.5 rounded uppercase font-mono">Required</span>
                                        )}
                                      </div>

                                      {pr?.url && (
                                        <div className="aspect-video relative rounded-lg overflow-hidden border border-slate-200 dark:border-slate-805 bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                                          <img src={pr.url} alt={proof.label} className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                                        </div>
                                      )}

                                      <div className="flex items-center gap-2">
                                        <input
                                          type="file"
                                          accept="image/*"
                                          id={`installer-proof-${proof.key}`}
                                          onChange={(e) => handleInstallerUploadProof(e, proof.key as any)}
                                          className="hidden"
                                        />
                                        <label
                                          htmlFor={`installer-proof-${proof.key}`}
                                          className="flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-amber-500 dark:hover:border-amber-400 text-[10px] font-bold text-center py-2 rounded-lg cursor-pointer transition-all uppercase tracking-wider block shadow-sm"
                                        >
                                          {uploadingProofType === proof.key ? 'Uploading Proof...' : pr?.url ? 'Change Photo Proof' : 'Upload Proof Photo'}
                                        </label>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          ) : (
                            
                            /* ADMIN / SUPER_ADMIN / VENDOR DROPDOWN STATS */
                            <div className="space-y-1">
                              <label className="text-[10px] text-slate-400 block font-bold font-mono">LEAD STATE STATUS</label>
                              <select
                                value={selectedLead.status}
                                onChange={(e) => handleStatusChange(e.target.value)}
                                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none font-semibold"
                              >
                                <option value="New Lead">New Lead</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Site Survey">Site Survey</option>
                                <option value="Survey Done">Survey Done</option>
                                <option value="Material Delivered">Material Delivered</option>
                                <option value="Installation Started">Installation Started</option>
                                <option value="Completed">Completed</option>
                                <option value="Rejected">Rejected</option>
                              </select>
                            </div>
                          )}
                        </div>

                      </div>

                      {/* LEAD PARTNER ASSIGNMENT SYSTEM (ADMIN and SUPER_ADMIN ONLY) */}
                      {(userRole === 'SUPER_ADMIN' || userRole === 'ADMIN') && (
                        <form onSubmit={handleSavePartnerAssignment} className="bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 space-y-4">
                          <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-mono flex items-center gap-1">
                            <Shield className="h-3.5 w-3.5" /> Administrative Partner Assignment
                          </span>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Assign to Vendor</label>
                              <select
                                value={selectedVendorEmail}
                                onChange={(e) => setSelectedVendorEmail(e.target.value)}
                                className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none font-semibold"
                              >
                                <option value="">Select Vendor Dealer</option>
                                {staffList.filter(s => s.role === 'VENDOR').map(s => (
                                  <option key={s._id || s.id} value={s.email}>{s.name} ({s.email})</option>
                                ))}
                              </select>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Assign to Installer</label>
                              <select
                                value={selectedInstallerEmail}
                                onChange={(e) => setSelectedInstallerEmail(e.target.value)}
                                className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none font-semibold"
                              >
                                <option value="">Select Field Installer</option>
                                {staffList.filter(s => s.role === 'INSTALLER').map(s => (
                                  <option key={s._id || s.id} value={s.email}>{s.name} ({s.email})</option>
                                ))}
                              </select>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Dealer Commission (₹)</label>
                              <input
                                type="number"
                                placeholder="Commission amount"
                                value={assignedCommission}
                                onChange={(e) => setAssignedCommission(Number(e.target.value))}
                                className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none font-mono"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Installation Target Date</label>
                              <input
                                type="date"
                                value={targetInstallationDate}
                                onChange={(e) => setTargetInstallationDate(e.target.value)}
                                className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none font-semibold"
                              />
                            </div>
                          </div>

                          <div className="flex justify-end">
                            <button
                              type="submit"
                              disabled={isUpdatingAssignment}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow disabled:opacity-50"
                            >
                              {isUpdatingAssignment ? 'Saving Assignments...' : 'Save Assignments to Lead'}
                            </button>
                          </div>
                        </form>
                      )}

                      {/* ADMIN/SUPER ADMIN DOCUMENT REVIEW VAULT */}
                      {(userRole === 'SUPER_ADMIN' || userRole === 'ADMIN') && (
                        <div className="bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 space-y-4 text-left">
                          <span className="text-[10px] font-bold text-sky-600 dark:text-sky-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                            <FileCheck className="h-4 w-4" /> Consumer Uploaded Documents & Verifications
                          </span>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                              { key: 'aadhaarCard', label: 'Aadhaar ID Card Proof', notes: docNotesAadhaar, setNotes: setDocNotesAadhaar },
                              { key: 'electricityBill', label: 'DISCOM Electricity Bill', notes: docNotesBill, setNotes: setDocNotesBill },
                              { key: 'housePhoto', label: 'House Physical Photo', notes: docNotesHouse, setNotes: setDocNotesHouse },
                              { key: 'roofPhoto', label: 'Rooftop Clear Area Photo', notes: docNotesRoof, setNotes: setDocNotesRoof }
                            ].map((doc) => {
                              const item = selectedLead.documents?.[doc.key];
                              return (
                                <div key={doc.key} className="bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800/80 space-y-3">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">{doc.label}</span>
                                      <span className="text-[9px] text-slate-400 font-mono">Key: {doc.key}</span>
                                    </div>
                                    {item?.status ? (
                                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono ${
                                        item.status === 'Verified' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-[#00C853] border border-emerald-100 dark:border-emerald-500/20' : 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-500/20'
                                      }`}>
                                        {item.status}
                                      </span>
                                    ) : (
                                      <span className="bg-slate-100 dark:bg-slate-900 text-slate-400 px-2 py-0.5 rounded text-[9px] font-bold font-mono">
                                        No Review Done
                                      </span>
                                    )}
                                  </div>

                                  {item?.url ? (
                                    <div className="space-y-2">
                                      <div className="relative aspect-video rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                                        <img src={item.url} alt={doc.label} className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="absolute bottom-2 right-2 bg-slate-950/80 hover:bg-slate-950 text-white font-bold text-[9px] px-2 py-1 rounded-md font-mono flex items-center gap-1 shadow">
                                          View Full Image [↗]
                                        </a>
                                      </div>

                                      {item.verifiedBy && (
                                        <p className="text-[9px] text-slate-400 font-semibold font-mono">
                                          Last Audited By: {item.verifiedBy} {item.verifiedAt ? `on ${new Date(item.verifiedAt).toLocaleDateString()}` : ''}
                                        </p>
                                      )}

                                      <div className="space-y-1.5 pt-1">
                                        <label className="text-[9px] font-bold text-slate-400 uppercase">Reviewer Comments</label>
                                        <input
                                          type="text"
                                          placeholder="E.g. Document image is clear and name matches Aadhaar exactly"
                                          value={doc.notes}
                                          onChange={(e) => doc.setNotes(e.target.value)}
                                          className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-[11px] text-slate-800 dark:text-white focus:outline-none"
                                        />
                                      </div>

                                      <div className="flex gap-2 pt-1">
                                        <button
                                          type="button"
                                          disabled={isUpdatingDocuments}
                                          onClick={() => handleVerifyDocument(doc.key, 'Verified')}
                                          className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer"
                                        >
                                          Approve
                                        </button>
                                        <button
                                          type="button"
                                          disabled={isUpdatingDocuments}
                                          onClick={() => handleVerifyDocument(doc.key, 'Rejected')}
                                          className="flex-1 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer"
                                        >
                                          Reject
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="py-6 text-center bg-slate-50 dark:bg-slate-900/40 rounded-lg border border-dashed border-slate-200 dark:border-slate-805">
                                      <p className="text-[10px] font-mono italic text-slate-400">Waiting for consumer upload in customer portal...</p>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* ADMIN/SUPER ADMIN PAYMENT LEDGER CONSOLE */}
                      {(userRole === 'SUPER_ADMIN' || userRole === 'ADMIN') && (
                        <div className="bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 space-y-4 text-left">
                          <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                            <IndianRupee className="h-4 w-4" /> Administrative Payment & Billing Ledger
                          </span>

                          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Total Contract Value (₹)</label>
                              <input
                                type="number"
                                placeholder="Total system quotation"
                                value={paymentTotalCost}
                                onChange={(e) => setPaymentTotalCost(Number(e.target.value))}
                                className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none font-mono font-bold"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase font-semibold">Advance Amount Collected (₹)</label>
                              <input
                                type="number"
                                placeholder="Advance collected"
                                value={paymentAdvancePaid}
                                onChange={(e) => setPaymentAdvancePaid(Number(e.target.value))}
                                className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none font-mono font-bold text-emerald-600 dark:text-emerald-400"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase font-semibold">Outstanding Remaining (₹)</label>
                              <div className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-500 dark:text-slate-400 font-mono font-bold">
                                ₹{Math.max(0, paymentTotalCost - paymentAdvancePaid).toLocaleString('en-IN')}
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase">Billing Status</label>
                              <select
                                value={paymentStatus}
                                onChange={(e) => setPaymentStatus(e.target.value as any)}
                                className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-white focus:outline-none font-semibold"
                              >
                                <option value="Pending">Pending Clearance</option>
                                <option value="Partial">Partial Deposit Received</option>
                                <option value="Completed">Completed / Full Payment</option>
                              </select>
                            </div>
                          </div>

                          <div className="flex justify-end pt-1">
                            <button
                              type="button"
                              disabled={isUpdatingFinancials}
                              onClick={handleSaveFinancials}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-md disabled:opacity-50"
                            >
                              {isUpdatingFinancials ? 'Saving Financials...' : 'Save Financial Ledger'}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Notes Remarks */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 block uppercase font-mono">Technical Comments & Site Survey Remarks</label>
                        <textarea
                          rows={3}
                          value={editingNotes}
                          onChange={(e) => setEditingNotes(e.target.value)}
                          placeholder="Add engineering audit records, grid feasibility logs, structural wind ratings comments here..."
                          className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                        />
                        <div className="flex justify-end pt-2">
                          <button
                            type="button"
                            onClick={handleSaveNotes}
                            className="bg-amber-500 text-slate-950 font-black px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider hover:bg-amber-600 transition-colors cursor-pointer shadow-md"
                          >
                            Save Technical Comments
                          </button>
                        </div>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            )}

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
