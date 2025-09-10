import { signUp } from '@/lib/auth-client';
import { signupSchema } from '@/app/(auth)/_validations/signup-schema';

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

  return await signUp.email(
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
}
