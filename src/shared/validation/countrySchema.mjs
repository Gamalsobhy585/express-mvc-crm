import { nameField } from './fields.mjs';
import { z } from './zod.mjs';

export const countrySchema = z.object({
  name: nameField,
});
