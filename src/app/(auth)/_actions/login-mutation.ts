import { signIn } from '@/lib/auth-client';
import { loginSchema } from '@/app/(auth)/_validation/login-schema';

export async function loginMutation(formData: FormData) {
  const values = {
    email: String(formData.get('email')),
    password: String(formData.get('password')),
  };

  const result = loginSchema.safeParse(values);
  if (!result.success) {
    return { error: result.error.issues[0].message };
  }

  const { error } = await signIn.email({
    email: values.email,
    password: values.password,
    callbackURL: '/games',
  });

  return { error: error?.message ?? null };
}
