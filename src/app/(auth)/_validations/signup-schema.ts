import { z } from 'zod';

export const signupSchema = z.object({
  name: z.string().min(2, 'Name muss mindestens 2 Zeichen haben'),
  color: z.string().min(3, 'Bitte eine Farbe angeben'),
  email: z.string().email('Bitte eine gültige E-Mail eingeben'),
  password: z.string().min(6, 'Passwort muss mindestens 6 Zeichen haben'),
});

export type SignupSchemaType = z.infer<typeof signupSchema>;
