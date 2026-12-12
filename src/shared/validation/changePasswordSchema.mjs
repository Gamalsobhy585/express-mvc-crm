import { messages } from './messages.mjs';
import { z } from './zod.mjs';

const MIN_LENGTH = 8;
const MAX_BYTES = 72; // bcrypt ignores everything after 72 bytes

// Run the cross-field checks even when another field is already invalid
const always = () => true;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, messages.currentRequired),
    newPassword: z
      .string()
      .min(MIN_LENGTH, messages.tooShort)
      .refine((value) => new TextEncoder().encode(value).length <= MAX_BYTES, messages.tooLong),
    confirmPassword: z.string().min(1, messages.confirmRequired),
  })
  .refine((data) => !data.confirmPassword || data.confirmPassword === data.newPassword, {
    path: ['confirmPassword'],
    message: messages.mismatch,
    when: always,
  })
  .refine((data) => !data.newPassword || data.newPassword !== data.currentPassword, {
    path: ['newPassword'],
    message: messages.same,
    when: always,
  });
