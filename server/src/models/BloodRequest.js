import mongoose from 'mongoose';
import { BLOOD_GROUPS, REQUEST_STATUSES, URGENCY_LEVELS } from '../utils/constants.js';

const bloodRequestSchema = new mongoose.Schema(
  {
    requester: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    bloodGroup: { type: String, required: true, enum: BLOOD_GROUPS, index: true },
    city: { type: String, required: true, trim: true, index: true },
    hospitalName: { type: String, required: true, trim: true, maxlength: 120 },
    urgency: { type: String, required: true, enum: URGENCY_LEVELS, default: 'medium' },
    notes: { type: String, trim: true, maxlength: 500, default: '' },
    status: { type: String, enum: REQUEST_STATUSES, default: 'pending', index: true },
    assignedDonor: { type: mongoose.Schema.Types.ObjectId, ref: 'Donor', default: null },
  },
  { timestamps: true }
);

export const BloodRequest = mongoose.model('BloodRequest', bloodRequestSchema);
