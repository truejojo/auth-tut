import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Bitte eine gültige E-Mail eingeben'),
  password: z
    .string()
    .trim()
    .min(6, 'Passwort muss mindestens 6 Zeichen haben'),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;
