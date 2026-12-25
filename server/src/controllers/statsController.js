import { Donor } from '../models/Donor.js';
import { BloodRequest } from '../models/BloodRequest.js';
import { User } from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const getStats = asyncHandler(async (_req, res) => {
  const [donors, available, requests, fulfilled, users, cities] = await Promise.all([
    Donor.countDocuments({ shareContactConsent: true }),
    Donor.countDocuments({ shareContactConsent: true, available: true }),
    BloodRequest.countDocuments(),
    BloodRequest.countDocuments({ status: 'fulfilled' }),
    User.countDocuments(),
    Donor.distinct('city', { shareContactConsent: true }),
  ]);

  return sendSuccess(res, {
    message: 'Platform statistics loaded.',
    data: {
      stats: {
        donors,
        availableDonors: available,
        requests,
        fulfilled,
        registeredUsers: users,
        cities: cities.length,
      },
    },
  });
});
