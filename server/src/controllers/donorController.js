import { Donor } from '../models/Donor.js';
import { BloodRequest } from '../models/BloodRequest.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { BLOOD_GROUPS } from '../utils/constants.js';
import { hasKeys, isNonEmpty, validateDonor } from '../utils/validate.js';

export const createDonor = asyncHandler(async (req, res) => {
  const existing = await Donor.findOne({ user: req.user._id });
  if (existing) {
    return sendError(res, { status: 409, message: 'You already have a donor profile.' });
  }

  const payload = {
    name: req.body?.name,
    bloodGroup: req.body?.bloodGroup,
    city: req.body?.city,
    area: req.body?.area || '',
    available: req.body?.available !== false,
    shareContactConsent: req.body?.shareContactConsent === true,
  };
  const errors = validateDonor(payload);
  if (hasKeys(errors)) {
    return sendError(res, { status: 400, message: 'Please fix the highlighted fields.', errors });
  }

  const donor = await Donor.create({
    user: req.user._id,
    name: payload.name.trim(),
    bloodGroup: payload.bloodGroup,
    city: payload.city.trim(),
    area: String(payload.area || '').trim(),
    available: payload.available,
    shareContactConsent: true,
  });

  return sendSuccess(res, {
    status: 201,
    message: 'Donor profile created.',
    data: { donor: donor.toPublicJSON() },
  });
});

export const getMyDonor = asyncHandler(async (req, res) => {
  const donor = await Donor.findOne({ user: req.user._id });
  if (!donor) {
    return sendError(res, { status: 404, message: 'No donor profile found.' });
  }
  return sendSuccess(res, {
    message: 'Donor profile loaded.',
    data: {
      donor: {
        ...donor.toPublicJSON(),
        shareContactConsent: donor.shareContactConsent,
      },
    },
  });
});

export const updateMyDonor = asyncHandler(async (req, res) => {
  const donor = await Donor.findOne({ user: req.user._id });
  if (!donor) {
    return sendError(res, { status: 404, message: 'No donor profile found.' });
  }

  const next = {
    name: req.body?.name ?? donor.name,
    bloodGroup: req.body?.bloodGroup ?? donor.bloodGroup,
    city: req.body?.city ?? donor.city,
    area: req.body?.area ?? donor.area,
    available: typeof req.body?.available === 'boolean' ? req.body.available : donor.available,
    shareContactConsent:
      typeof req.body?.shareContactConsent === 'boolean'
        ? req.body.shareContactConsent
        : donor.shareContactConsent,
  };

  if (next.shareContactConsent !== true) {
    return sendError(res, {
      status: 400,
      message: 'Contact sharing consent is required to keep a public donor profile.',
      errors: { shareContactConsent: 'Consent is required.' },
    });
  }

  const errors = validateDonor({ ...next, shareContactConsent: true });
  if (hasKeys(errors)) {
    return sendError(res, { status: 400, message: 'Please fix the highlighted fields.', errors });
  }

  donor.name = next.name.trim();
  donor.bloodGroup = next.bloodGroup;
  donor.city = next.city.trim();
  donor.area = String(next.area || '').trim();
  donor.available = next.available;
  donor.shareContactConsent = true;
  await donor.save();

  return sendSuccess(res, {
    message: 'Donor profile updated.',
    data: { donor: { ...donor.toPublicJSON(), shareContactConsent: donor.shareContactConsent } },
  });
});

export const searchDonors = asyncHandler(async (req, res) => {
  const { bloodGroup, city } = req.query;
  const errors = {};
  if (!BLOOD_GROUPS.includes(bloodGroup)) errors.bloodGroup = 'Select a valid blood group.';
  if (!isNonEmpty(city, 2, 80)) errors.city = 'City is required.';
  if (hasKeys(errors)) {
    return sendError(res, { status: 400, message: 'Search requires a blood group and city.', errors });
  }

  const cityRegex = new RegExp(`^${escapeRegex(city.trim())}$`, 'i');
  const donors = await Donor.find({
    bloodGroup,
    city: cityRegex,
    shareContactConsent: true,
  })
    .sort({ available: -1, updatedAt: -1 })
    .limit(50);

  return sendSuccess(res, {
    message: donors.length ? 'Donors found.' : 'No donors matched this search.',
    data: {
      donors: donors.map((d) => d.toPublicJSON()),
      count: donors.length,
    },
  });
});

export const requestDonorContact = asyncHandler(async (req, res) => {
  const donor = await Donor.findById(req.params.id).populate('user', 'name email phone');
  if (!donor) {
    return sendError(res, { status: 404, message: 'Donor not found.' });
  }
  if (!donor.shareContactConsent) {
    return sendError(res, {
      status: 403,
      message: 'This donor has not consented to share contact details.',
    });
  }

  return sendSuccess(res, {
    message: 'Contact details shared with your consent-based request.',
    data: {
      contact: {
        donorId: donor._id,
        name: donor.name,
        bloodGroup: donor.bloodGroup,
        city: donor.city,
        area: donor.area || '',
        email: donor.user?.email,
        phone: donor.user?.phone,
      },
    },
  });
});

export const matchingRequests = asyncHandler(async (req, res) => {
  const donor = await Donor.findOne({ user: req.user._id });
  if (!donor) {
    return sendError(res, { status: 404, message: 'No donor profile found.' });
  }

  const cityRegex = new RegExp(`^${escapeRegex(donor.city)}$`, 'i');
  const requests = await BloodRequest.find({
    bloodGroup: donor.bloodGroup,
    city: cityRegex,
    status: { $in: ['pending', 'approved', 'in_progress'] },
  })
    .populate('requester', 'name')
    .sort({ urgency: -1, createdAt: -1 });

  return sendSuccess(res, {
    message: 'Matching blood requests loaded.',
    data: {
      requests: requests.map((r) => formatRequest(r)),
    },
  });
});

export const respondToRequest = asyncHandler(async (req, res) => {
  const donor = await Donor.findOne({ user: req.user._id });
  if (!donor) {
    return sendError(res, { status: 404, message: 'No donor profile found.' });
  }
  if (!donor.available) {
    return sendError(res, { status: 400, message: 'Set yourself as available before accepting a request.' });
  }

  const request = await BloodRequest.findById(req.params.id);
  if (!request) {
    return sendError(res, { status: 404, message: 'Blood request not found.' });
  }
  if (!['pending', 'approved'].includes(request.status)) {
    return sendError(res, { status: 400, message: 'This request is no longer open.' });
  }
  if (request.bloodGroup !== donor.bloodGroup) {
    return sendError(res, { status: 400, message: 'Blood group does not match this request.' });
  }

  request.status = 'in_progress';
  request.assignedDonor = donor._id;
  await request.save();

  return sendSuccess(res, {
    message: 'You accepted this blood request.',
    data: { request: formatRequest(request) },
  });
});

function formatRequest(request) {
  return {
    id: request._id,
    bloodGroup: request.bloodGroup,
    city: request.city,
    hospitalName: request.hospitalName,
    urgency: request.urgency,
    notes: request.notes || '',
    status: request.status,
    assignedDonor: request.assignedDonor || null,
    requesterName: request.requester?.name || undefined,
    createdAt: request.createdAt,
    updatedAt: request.updatedAt,
  };
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
