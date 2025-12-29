import mongoose, { Schema, Document } from 'mongoose';

export interface IRide extends Document {
  riderId?: string;
  userId?: string;
  pickup: { lat: number; lng: number; address?: string };
  dropoff: { lat: number; lng: number; address?: string };
  fare?: number;
  status: string;
}

const RideSchema: Schema = new Schema(
  {
    riderId: { type: Schema.Types.ObjectId, ref: 'Driver' },
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    pickup: { type: Object, required: true },
    dropoff: { type: Object, required: true },
    fare: { type: Number },
    status: { type: String, default: 'pending' }
  },
  { timestamps: true }
);

export default mongoose.model<IRide>('Ride', RideSchema);
