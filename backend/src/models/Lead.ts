import mongoose, { Schema } from 'mongoose';
import { ILeadDocument } from '../types';

const leadSchema = new Schema<ILeadDocument>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Qualified', 'Lost'],
      default: 'New',
    },
    source: {
      type: String,
      enum: ['Website', 'Instagram', 'Referral'],
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<ILeadDocument>('Lead', leadSchema);