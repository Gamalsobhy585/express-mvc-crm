import { messages } from './messages.mjs';
import { z } from './zod.mjs';

export const nameField = z.string().trim().min(1, messages.nameRequired).max(100, messages.nameTooLong);
