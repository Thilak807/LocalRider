import mongoose, { Schema, Document } from 'mongoose';

export interface IDriver extends Document {
  name?: string;
  phone: string;
  isVerified: boolean;
  isOnline: boolean;
  vehicle?: string;
  avatarUrl?: string;
}

const DriverSchema: Schema = new Schema(
  {
    name: { type: String },
    phone: { type: String, required: true, unique: true },
    isVerified: { type: Boolean, default: false },
    isOnline: { type: Boolean, default: false },
    vehicle: { type: String },
    avatarUrl: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model<IDriver>('Driver', DriverSchema);
