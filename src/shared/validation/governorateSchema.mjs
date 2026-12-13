import { nameField } from './fields.mjs';
import { messages } from './messages.mjs';
import { z } from './zod.mjs';

export const governorateSchema = z.object({
  name: nameField,
  countryId: z.string().min(1, messages.countryRequired),
});
