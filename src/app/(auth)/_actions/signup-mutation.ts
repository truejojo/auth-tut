'use server';

import { signUp } from '@/lib/auth-client';
import { signupSchema } from '@/app/(auth)/_validations/signup-schema';
import { prisma } from '@/lib/prisma';
import { Color } from '@/generated/prisma';

export async function signupMutation(formData: FormData) {
  const values = {
    name: String(formData.get('name')),
    color: String(formData.get('color')),
    email: String(formData.get('email')),
    password: String(formData.get('password')),
  };

  const result = signupSchema.safeParse(values);
  if (!result.success) {
    return { error: result.error.issues[0].message };
  }

  // Signup mit better-auth
  const signupResult = await signUp.email(
    {
      name: values.name,
      email: values.email,
      password: values.password,
    },
    {
      onRequest: () => {},
      onResponse: () => {},
      onError: (ctx) => {
        console.log(ctx.error.message);
      },
      onSuccess: () => {
        console.log('Signup successful');
      },
    },
  );

  // User-Farbe nach Signup setzen
  if (!signupResult?.error) {
    await prisma.user.update({
      where: { email: values.email },
      data: { color: values.color as Color },
    });
  }

  return signupResult;
}
