import { Router, Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { 
  login, 
  registerAdmin, 
  changePassword,
  getUsersList,
  createStaffUser,
  updateStaffUser,
  deleteStaffUser
} from '../controllers/authController';
import {
  createLead,
  getLeads,
  updateLead,
  deleteLead,
  exportCSV,
  exportExcel,
  getAdminReportSummary
} from '../controllers/leadController';
import {
  requestCustomerOTP,
  verifyCustomerOTP,
  getCustomerProfile,
  uploadCustomerDocument
} from '../controllers/customerController';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_solar_jwt_key_2026';

// Extend Express Request type to include decoded user credentials
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: 'SUPER_ADMIN' | 'ADMIN' | 'VENDOR' | 'INSTALLER' | 'CUSTOMER';
    name: string;
    district?: string;
    permissions: string[];
  };
}

// JWT Authentication Middleware
export function authenticateToken(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers['authorization'];
  let token = authHeader && authHeader.split(' ')[1];

  if (!token && req.query.token) {
    token = req.query.token as string;
  }

  if (!token) {
    res.status(401).json({ error: 'Access denied: Authorization token required.' });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({ error: 'Session expired or invalid security signature.' });
  }
}

// Role Authorization Middleware
export function requireRole(roles: ('SUPER_ADMIN' | 'ADMIN' | 'VENDOR' | 'INSTALLER' | 'CUSTOMER')[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'Access denied: Authentication required.' });
      return;
    }
    if (!roles.includes(req.user.role)) {
      res.status(403).json({ error: `Permission Denied: This operation requires one of these roles: [${roles.join(', ')}].` });
      return;
    }
    next();
  };
}

// In-Memory Rate Limiting for Lead Submissions
const ipSubmissions = new Map<string, { count: number; firstSubmit: number }>();

export function rateLimitLeads(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  // If user is authenticated as an active admin/vendor/staff, bypass public rate limit check
  if (req.headers['authorization']) {
    return next();
  }

  const ip = req.ip || req.headers['x-forwarded-for'] as string || 'unknown_ip';
  const limit = 10; // max 10 leads in 15 mins for public
  const windowMs = 15 * 60 * 1000;
  const now = Date.now();

  const submissionData = ipSubmissions.get(ip);
  if (!submissionData) {
    ipSubmissions.set(ip, { count: 1, firstSubmit: now });
    return next();
  }

  if (now - submissionData.firstSubmit > windowMs) {
    // Reset window
    ipSubmissions.set(ip, { count: 1, firstSubmit: now });
    return next();
  }

  if (submissionData.count >= limit) {
    res.status(429).json({ error: 'Too many lead submissions from this network. Please wait 15 minutes before submitting again.' });
    return;
  }

  submissionData.count += 1;
  next();
}

// --- Public / Basic Authentication Routes ---
router.post('/auth/login', login);
router.post('/auth/register-admin', registerAdmin); // Super Admin initial bootstrap endpoint

// --- Customer Portal OTP-based Login System ---
router.post('/customer/request-otp', requestCustomerOTP);
router.post('/customer/verify-otp', verifyCustomerOTP);

// --- Authenticated User Password Upgrades (Clears Temporary Password) ---
router.post('/auth/change-password', authenticateToken, changePassword);

// --- Super Admin User & Dealer Control System ---
router.get('/auth/users', authenticateToken, requireRole(['SUPER_ADMIN', 'ADMIN']), getUsersList);
router.post('/auth/users', authenticateToken, requireRole(['SUPER_ADMIN']), createStaffUser);
router.put('/auth/users/:id', authenticateToken, requireRole(['SUPER_ADMIN']), updateStaffUser);
router.delete('/auth/users/:id', authenticateToken, requireRole(['SUPER_ADMIN']), deleteStaffUser);

// --- Customer Leads (Public/Vendor submits; rates are checked only for public visitors) ---
router.post('/leads', rateLimitLeads, createLead);

// --- Secure CRM Ledger Routes (Requires token & role checks) ---
router.get('/leads', authenticateToken, requireRole(['SUPER_ADMIN', 'ADMIN', 'VENDOR', 'INSTALLER']), getLeads);
router.put('/leads/:id', authenticateToken, requireRole(['SUPER_ADMIN', 'ADMIN', 'VENDOR', 'INSTALLER']), updateLead);
router.delete('/leads/:id', authenticateToken, requireRole(['SUPER_ADMIN', 'ADMIN']), deleteLead); // Super Admin / Admin delete only

// --- Secure Download / Report Exports ---
router.get('/leads/export/csv', authenticateToken, requireRole(['SUPER_ADMIN', 'ADMIN', 'VENDOR']), exportCSV);
router.get('/leads/export/xlsx', authenticateToken, requireRole(['SUPER_ADMIN', 'ADMIN', 'VENDOR']), exportExcel);

// --- Customer Portal Profile & Secure Document Upload endpoints ---
router.get('/customer/profile', authenticateToken, requireRole(['CUSTOMER']), getCustomerProfile);
router.post('/customer/upload-document', authenticateToken, requireRole(['CUSTOMER']), uploadCustomerDocument);

// --- Secure ERP Analytical Reports endpoint ---
router.get('/reports/summary', authenticateToken, requireRole(['SUPER_ADMIN', 'ADMIN']), getAdminReportSummary);

export default router;
