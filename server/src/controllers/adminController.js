import { User } from '../models/User.js';
import { Donor } from '../models/Donor.js';
import { BloodRequest } from '../models/BloodRequest.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { BLOOD_GROUPS } from '../utils/constants.js';
import { isValidStatus } from '../utils/validate.js';

export const listUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 }).select('-password');
  return sendSuccess(res, {
    message: 'Users loaded.',
    data: {
      users: users.map((u) => u.toSafeJSON()),
    },
  });
});

export const listDonors = asyncHandler(async (_req, res) => {
  const donors = await Donor.find().populate('user', 'name email phone role').sort({ createdAt: -1 });
  return sendSuccess(res, {
    message: 'Donor profiles loaded.',
    data: {
      donors: donors.map((d) => ({
        ...d.toPublicJSON(),
        shareContactConsent: d.shareContactConsent,
        user: d.user
          ? { id: d.user._id, name: d.user.name, email: d.user.email, phone: d.user.phone, role: d.user.role }
          : null,
      })),
    },
  });
});

export const updateDonor = asyncHandler(async (req, res) => {
  const donor = await Donor.findById(req.params.id);
  if (!donor) {
    return sendError(res, { status: 404, message: 'Donor not found.' });
  }

  if (req.body?.name) donor.name = String(req.body.name).trim();
  if (req.body?.city) donor.city = String(req.body.city).trim();
  if (req.body?.area != null) donor.area = String(req.body.area).trim();
  if (typeof req.body?.available === 'boolean') donor.available = req.body.available;
  if (req.body?.bloodGroup) {
    if (!BLOOD_GROUPS.includes(req.body.bloodGroup)) {
      return sendError(res, { status: 400, message: 'Invalid blood group.' });
    }
    donor.bloodGroup = req.body.bloodGroup;
  }
  if (typeof req.body?.shareContactConsent === 'boolean') {
    donor.shareContactConsent = req.body.shareContactConsent;
  }

  await donor.save();
  return sendSuccess(res, {
    message: 'Donor profile updated.',
    data: { donor: { ...donor.toPublicJSON(), shareContactConsent: donor.shareContactConsent } },
  });
});

export const listRequests = asyncHandler(async (_req, res) => {
  const requests = await BloodRequest.find()
    .populate('requester', 'name email')
    .populate('assignedDonor', 'name bloodGroup city')
    .sort({ createdAt: -1 });

  return sendSuccess(res, {
    message: 'Blood requests loaded.',
    data: {
      requests: requests.map((r) => ({
        id: r._id,
        bloodGroup: r.bloodGroup,
        city: r.city,
        hospitalName: r.hospitalName,
        urgency: r.urgency,
        notes: r.notes || '',
        status: r.status,
        requester: r.requester ? { id: r.requester._id, name: r.requester.name, email: r.requester.email } : null,
        assignedDonor: r.assignedDonor
          ? {
              id: r.assignedDonor._id,
              name: r.assignedDonor.name,
              bloodGroup: r.assignedDonor.bloodGroup,
              city: r.assignedDonor.city,
            }
          : null,
        createdAt: r.createdAt,
        updatedAt: r.updatedAt,
      })),
    },
  });
});

export const updateRequestStatus = asyncHandler(async (req, res) => {
  const { status } = req.body || {};
  if (!isValidStatus(status)) {
    return sendError(res, { status: 400, message: 'Invalid request status.' });
  }

  const request = await BloodRequest.findById(req.params.id);
  if (!request) {
    return sendError(res, { status: 404, message: 'Blood request not found.' });
  }

  request.status = status;
  await request.save();
  return sendSuccess(res, {
    message: 'Request status updated.',
    data: {
      request: {
        id: request._id,
        status: request.status,
        bloodGroup: request.bloodGroup,
        city: request.city,
        hospitalName: request.hospitalName,
        urgency: request.urgency,
        updatedAt: request.updatedAt,
      },
    },
  });
});
