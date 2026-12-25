export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
export const URGENCY_LEVELS = ['low', 'medium', 'high', 'critical'];
export const REQUEST_STATUSES = ['pending', 'approved', 'in_progress', 'fulfilled', 'rejected', 'cancelled'];
export const ROLES = ['user', 'admin'];

export function sanitizeUser(user) {
  if (!user) return null;
  const obj = typeof user.toObject === 'function' ? user.toObject() : { ...user };
  delete obj.password;
  return obj;
}
