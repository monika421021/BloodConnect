import { BloodRequest } from '../models/BloodRequest.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { hasKeys, validateBloodRequest } from '../utils/validate.js';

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
    createdAt: request.createdAt,
    updatedAt: request.updatedAt,
  };
}

export const createRequest = asyncHandler(async (req, res) => {
  const payload = {
    bloodGroup: req.body?.bloodGroup,
    city: req.body?.city,
    hospitalName: req.body?.hospitalName,
    urgency: req.body?.urgency,
    notes: req.body?.notes || '',
  };
  const errors = validateBloodRequest(payload);
  if (hasKeys(errors)) {
    return sendError(res, { status: 400, message: 'Please fix the highlighted fields.', errors });
  }

  const request = await BloodRequest.create({
    requester: req.user._id,
    bloodGroup: payload.bloodGroup,
    city: payload.city.trim(),
    hospitalName: payload.hospitalName.trim(),
    urgency: payload.urgency,
    notes: String(payload.notes || '').trim(),
    status: 'pending',
  });

  return sendSuccess(res, {
    status: 201,
    message: 'Blood request submitted.',
    data: { request: formatRequest(request) },
  });
});

export const myRequests = asyncHandler(async (req, res) => {
  const requests = await BloodRequest.find({ requester: req.user._id }).sort({ createdAt: -1 });
  return sendSuccess(res, {
    message: requests.length ? 'Your blood requests loaded.' : 'You have not submitted any requests yet.',
    data: { requests: requests.map(formatRequest) },
  });
});

export const cancelRequest = asyncHandler(async (req, res) => {
  const request = await BloodRequest.findById(req.params.id);
  if (!request) {
    return sendError(res, { status: 404, message: 'Blood request not found.' });
  }
  if (String(request.requester) !== String(req.user._id) && req.user.role !== 'admin') {
    return sendError(res, { status: 403, message: 'You can only cancel your own requests.' });
  }
  if (['fulfilled', 'cancelled', 'rejected'].includes(request.status)) {
    return sendError(res, { status: 400, message: 'This request can no longer be cancelled.' });
  }

  request.status = 'cancelled';
  await request.save();
  return sendSuccess(res, {
    message: 'Request cancelled.',
    data: { request: formatRequest(request) },
  });
});
