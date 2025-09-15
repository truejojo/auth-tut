import { z } from 'zod';
import { COLORS } from '@/lib/colors';

export const signupSchema = z.object({
  name: z.string().trim().min(2, 'Name muss mindestens 2 Zeichen haben'),
  color: z
    .string()
    .trim()
    .toLowerCase()
    .refine((v) => (COLORS as readonly string[]).includes(v), 'Bitte eine gültige Farbe auswählen'),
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

export type SignupSchemaType = z.infer<typeof signupSchema>;
