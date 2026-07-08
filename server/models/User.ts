import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  phone: string;
  role: 'SUPER_ADMIN' | 'ADMIN' | 'VENDOR' | 'INSTALLER';
  district?: string;
  state?: string;
  passwordHash: string;
  status: 'Active' | 'Blocked' | 'Suspended';
  mustChangePassword: boolean;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, default: '' },
  role: { 
    type: String, 
    enum: ['SUPER_ADMIN', 'ADMIN', 'VENDOR', 'INSTALLER'], 
    default: 'ADMIN' 
  },
  district: { type: String, default: '' },
  state: { type: String, default: 'Uttar Pradesh' },
  passwordHash: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['Active', 'Blocked', 'Suspended'], 
    default: 'Active' 
  },
  mustChangePassword: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
