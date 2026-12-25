import mongoose from 'mongoose';
import { BLOOD_GROUPS } from '../utils/constants.js';

const donorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    bloodGroup: { type: String, required: true, enum: BLOOD_GROUPS, index: true },
    city: { type: String, required: true, trim: true, index: true },
    area: { type: String, trim: true, default: '' },
    available: { type: Boolean, default: true, index: true },
    shareContactConsent: { type: Boolean, required: true, default: false },
  },
  { timestamps: true }
);

donorSchema.index({ bloodGroup: 1, city: 1, available: 1 });

donorSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id,
    name: this.name,
    bloodGroup: this.bloodGroup,
    city: this.city,
    area: this.area || '',
    available: this.available,
    contactShareEnabled: Boolean(this.shareContactConsent),
    createdAt: this.createdAt,
  };
};

export const Donor = mongoose.model('Donor', donorSchema);
