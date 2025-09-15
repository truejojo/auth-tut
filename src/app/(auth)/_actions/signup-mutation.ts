'use server';

import { signUp } from '@/lib/auth-client';
import { signupSchema } from '@/app/(auth)/_validations/signup-schema';
import { prisma } from '@/lib/prisma';
import { Color } from '@/generated/prisma';

type ActionResult =
  | { success: true }
  | {
      success: false;
      formError?: string;
      fieldErrors?: Partial<
        Record<'name' | 'color' | 'email' | 'password', string[]>
      >;
    };

export async function signupMutation(
  formData: FormData,
): Promise<ActionResult> {
  // Extract and normalize
  const values = {
    name: String(formData.get('name') ?? '').trim(),
    color: String(formData.get('color') ?? '')
      .trim()
      .toLowerCase(),
    email: String(formData.get('email') ?? '')
      .trim()
      .toLowerCase(),
    password: String(formData.get('password') ?? '').trim(),
  };

  // Validate
  const parsed = signupSchema.safeParse(values);
  if (!parsed.success) {
    const { fieldErrors } = parsed.error.flatten();
    return { success: false, fieldErrors };
  }

  // Signup mit better-auth
  const { error } = await signUp.email(
    {
      name: values.name,
      email: values.email,
      password: values.password,
    },
    {
      onRequest: () => {},
      onResponse: () => {},
      onError: () => {},
      onSuccess: () => {},
    },
  );

  if (error) {
    // Häufige Fälle: Duplicate email etc. Generische Meldung ausgeben
    return { success: false, formError: 'Registrierung fehlgeschlagen.' };
  }

  // User-Farbe nach Signup setzen (Best effort, Fehler nicht an den User leaken)
  try {
    await prisma.user.update({
      where: { email: values.email },
      data: { color: values.color as Color },
    });
  } catch {}

  return { success: true };
}
