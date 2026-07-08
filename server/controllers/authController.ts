import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { dbEngine } from '../database/db';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_solar_jwt_key_2026';

// Map roles to structured permissions list for client-side and server-side assertions
function getPermissionsForRole(role: string): string[] {
  switch (role) {
    case 'SUPER_ADMIN':
      return ['manage_users', 'view_leads', 'edit_leads', 'delete_leads', 'assign_leads', 'export_reports', 'settings'];
    case 'ADMIN':
      return ['view_leads', 'edit_leads', 'assign_leads', 'export_reports'];
    case 'VENDOR':
      return ['view_assigned_leads', 'create_leads', 'track_commission'];
    case 'INSTALLER':
      return ['view_assigned_leads', 'update_assigned_leads'];
    default:
      return [];
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: 'Please provide email and password' });
    return;
  }

  try {
    const user = await dbEngine.findUserByEmail(email);
    if (!user) {
      res.status(401).json({ error: 'Invalid credentials. User not found.' });
      return;
    }

    // Check account status
    if (user.status === 'Blocked' || user.status === 'Suspended') {
      res.status(403).json({ error: `Your account is currently ${user.status}. Please contact the Super Admin for authorization.` });
      return;
    }

    const isMatch = bcrypt.compareSync(password, user.passwordHash);
    if (!isMatch) {
      res.status(401).json({ error: 'Invalid security password.' });
      return;
    }

    // Role, permissions, and session signature
    const permissions = getPermissionsForRole(user.role);

    // Sign JWT token
    const token = jwt.sign(
      { 
        id: user._id || user.id, 
        email: user.email, 
        role: user.role, 
        name: user.name,
        district: user.district,
        permissions,
        mustChangePassword: user.mustChangePassword
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user._id || user.id,
        email: user.email,
        role: user.role,
        name: user.name,
        phone: user.phone || '',
        district: user.district || '',
        state: user.state || 'Uttar Pradesh',
        status: user.status,
        mustChangePassword: user.mustChangePassword,
        permissions
      }
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server authentication error' });
  }
}

// Endpoint to let logged-in users change their password (e.g. to clear mustChangePassword on first login)
export async function changePassword(req: any, res: Response): Promise<void> {
  const { currentPassword, newPassword } = req.body;
  const userId = req.user?.id;

  if (!userId || !newPassword) {
    res.status(400).json({ error: 'Missing required fields for password update.' });
    return;
  }

  try {
    const user = await dbEngine.findUserById(userId);
    if (!user) {
      res.status(404).json({ error: 'User session not found.' });
      return;
    }

    // Verify current password if provided (optional but highly recommended if they are already logged in and it's not their first temp login)
    if (currentPassword && !user.mustChangePassword) {
      const isMatch = bcrypt.compareSync(currentPassword, user.passwordHash);
      if (!isMatch) {
        res.status(401).json({ error: 'Current password verification failed.' });
        return;
      }
    }

    await dbEngine.updateUser(userId, {
      password: newPassword,
      mustChangePassword: false
    });

    res.json({ message: 'Password updated successfully! Please re-login with your new credentials.' });
  } catch (error: any) {
    console.error('Change password error:', error);
    res.status(500).json({ error: 'Failed to update account security credentials.' });
  }
}

export async function registerAdmin(req: Request, res: Response): Promise<void> {
  const { name, email, password, registrationToken } = req.body;

  if (!name || !email || !password) {
    res.status(400).json({ error: 'Please provide name, email, and password.' });
    return;
  }

  try {
    const superAdminCount = await dbEngine.countSuperAdmins();
    const tokenSecret = process.env.ADMIN_REGISTRATION_TOKEN;

    const isBootstrap = superAdminCount === 0;
    const isTokenValid = tokenSecret && registrationToken === tokenSecret;

    if (!isBootstrap && !isTokenValid) {
      res.status(403).json({ error: 'Initial administrator registration is already closed. Please contact the existing Super Admin.' });
      return;
    }

    const existing = await dbEngine.findUserByEmail(email);
    if (existing) {
      res.status(400).json({ error: 'User with this email already exists.' });
      return;
    }

    const newUser = await dbEngine.createUser({
      name,
      email,
      password,
      role: 'SUPER_ADMIN',
      status: 'Active',
      mustChangePassword: false
    });

    res.status(201).json({
      message: 'Super Admin account bootstrapped successfully.',
      user: {
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error: any) {
    console.error('Register super-admin error:', error);
    res.status(500).json({ error: 'Failed to bootstrap first administrator account.' });
  }
}

// User CRUD Management functions for the Super Admin user control deck
export async function getUsersList(req: Request, res: Response): Promise<void> {
  try {
    const list = await dbEngine.getUsers();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Failed to list authorized solar staff.' });
  }
}

export async function createStaffUser(req: Request, res: Response): Promise<void> {
  const { name, email, phone, role, district, state, password } = req.body;

  if (!name || !email || !role || !password) {
    res.status(400).json({ error: 'Name, email, password, and role are required.' });
    return;
  }

  try {
    const existing = await dbEngine.findUserByEmail(email);
    if (existing) {
      res.status(400).json({ error: 'A user account with this email already exists.' });
      return;
    }

    const created = await dbEngine.createUser({
      name,
      email,
      phone: phone || '',
      role,
      district: district || '',
      state: state || 'Uttar Pradesh',
      password,
      status: 'Active',
      mustChangePassword: true // Forces they reset password upon first login
    });

    // Email/SMS template simulated notification payload response
    const notificationPayload = {
      template: 'Your account has been created',
      recipientName: name,
      recipientEmail: email,
      username: email,
      temporaryPassword: password,
      securityNotice: 'You will be requested to update this temporary password immediately upon your first login.'
    };

    res.status(201).json({
      message: 'Staff user created successfully.',
      user: created,
      notification: notificationPayload
    });
  } catch (err: any) {
    console.error('Error creating user:', err);
    res.status(500).json({ error: 'Internal error while writing new staff credentials.' });
  }
}

export async function updateStaffUser(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const updateData = req.body;

  try {
    const updated = await dbEngine.updateUser(id, updateData);
    if (!updated) {
      res.status(404).json({ error: 'Staff user not found.' });
      return;
    }
    res.json({ message: 'User updated successfully.', user: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to apply user modifications.' });
  }
}

export async function deleteStaffUser(req: Request, res: Response): Promise<void> {
  const { id } = req.params;

  try {
    const deleted = await dbEngine.deleteUser(id);
    if (!deleted) {
      res.status(404).json({ error: 'User record not found.' });
      return;
    }
    res.json({ message: 'Staff user account removed from system database.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to purge user.' });
  }
}
