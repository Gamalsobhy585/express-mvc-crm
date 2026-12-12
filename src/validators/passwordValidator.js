const MIN_LENGTH = 8;
const MAX_BYTES = 72; // bcrypt ignores everything after 72 bytes

// Returns the key of the first error, or null when the input is valid
function validatePasswordChange({ currentPassword, newPassword, confirmPassword }) {
  if (newPassword.length < MIN_LENGTH) return 'tooShort';
  if (Buffer.byteLength(newPassword) > MAX_BYTES) return 'tooLong';
  if (newPassword !== confirmPassword) return 'mismatch';
  if (newPassword === currentPassword) return 'same';
  return null;
}

module.exports = { validatePasswordChange };
