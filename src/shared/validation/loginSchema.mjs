import { messages } from './messages.mjs';
import { z } from './zod.mjs';

export const loginSchema = z.object({
  username: z.string().trim().min(1, messages.usernameRequired).max(50, messages.usernameTooLong),
  password: z.string().min(1, messages.passwordRequired),
});
