import { signIn } from '@/lib/auth-client';
import { loginSchema } from '@/app/(auth)/_validations/login-schema';

type ActionResult =
  | { success: true }
  | {
      success: false;
      formError?: string;
      fieldErrors?: Partial<Record<'email' | 'password', string[]>>;
    };

export async function loginMutation(formData: FormData): Promise<ActionResult> {
  // Extract and normalize
  const values = {
    email: String(formData.get('email') ?? '').trim().toLowerCase(),
    password: String(formData.get('password') ?? '').trim(),
  };

  // Validate
  const result = loginSchema.safeParse(values);
  if (!result.success) {
    const { fieldErrors } = result.error.flatten();
    return { success: false, fieldErrors };
  }

  // Sign in via better-auth
  const { error } = await signIn.email({
    email: values.email,
    password: values.password,
    callbackURL: '/games',
  });

  if (error) {
    // Sanitize message (avoid revealing if email exists)
    const generic = 'E-Mail oder Passwort ist ungültig.';
    const msg = typeof error.message === 'string' && error.message.trim().length > 0 ? generic : generic;
    return { success: false, formError: msg };
  }

  return { success: true };
}
