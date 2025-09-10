import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Bitte eine gültige E-Mail eingeben'),
  password: z.string().min(6, 'Passwort muss mindestens 6 Zeichen haben'),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;
