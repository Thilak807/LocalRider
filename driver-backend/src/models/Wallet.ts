import mongoose, { Schema, Document } from 'mongoose';

export interface IWallet extends Document {
  ownerId: string;
  balance: number;
}

const WalletSchema: Schema = new Schema(
  {
    ownerId: { type: Schema.Types.ObjectId, required: true, refPath: 'ownerModel' },
    ownerModel: { type: String, required: true, enum: ['Driver', 'User'] },
    balance: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model<IWallet>('Wallet', WalletSchema);
