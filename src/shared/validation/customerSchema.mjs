import { nameField } from './fields.mjs';
import { messages } from './messages.mjs';
import { z } from './zod.mjs';

const date = z.iso.date(messages.dateRequired);

export const customerSchema = z
  .object({
    name: nameField,
    phone: z.string().trim().regex(/^\+?[0-9]{8,15}$/, messages.phoneInvalid),
    address: z.string().trim().min(1, messages.addressRequired).max(255, messages.addressTooLong),
    countryId: z.string().min(1, messages.countryRequired),
    governorateId: z.string().min(1, messages.governorateRequired),
    identifierNumber: z.string().trim().min(1, messages.identifierRequired).max(50, messages.identifierTooLong),
    identifierBeginDate: date,
    identifierExpireDate: date,
  })
  .refine(
    (data) =>
      !data.identifierBeginDate || !data.identifierExpireDate || data.identifierExpireDate > data.identifierBeginDate,
    { path: ['identifierExpireDate'], message: messages.dateOrder, when: () => true },
  );
