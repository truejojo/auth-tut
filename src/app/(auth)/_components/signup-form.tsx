'use client';

import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { signupSchema } from '@/app/(auth)/_validations/signup-schema';
import { signupMutation } from '@/app/(auth)/_actions/signup-mutation';
import {
  AuthForm,
  AuthFieldWrapper,
  AuthSubmitButton,
} from '@/app/(auth)/_components/elements';

const SignupForm = () => {
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(evt: React.FormEvent<HTMLFormElement>) {
    evt.preventDefault();
    setError(null);

    const formData = new FormData(evt.currentTarget);
    const values = {
      name: String(formData.get('name')),
      color: String(formData.get('color')),
      email: String(formData.get('email')),
      password: String(formData.get('password')),
    };

    const result = signupSchema.safeParse(values);
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    const data = await signupMutation(formData);
    if (data) {
      await signupMutation(formData);
    }
  }

  return (
    <AuthForm handleSubmit={handleSubmit}>
      <AuthFieldWrapper>
        <Label htmlFor='name'>Name:</Label>
        <Input type='text' name='name' id='name' />
      </AuthFieldWrapper>
      <AuthFieldWrapper>
        <Label htmlFor='color'>Color:</Label>
        <Input type='text' name='color' id='color' />
      </AuthFieldWrapper>
      <AuthFieldWrapper>
        <Label htmlFor='email'>Email</Label>
        <Input type='email' id='email' name='email' />
      </AuthFieldWrapper>

      <AuthFieldWrapper>
        <Label htmlFor='password'>Password</Label>
        <Input type='password' id='password' name='password' />
      </AuthFieldWrapper>

      {error && <div className='text-red-500'>{error}</div>}

      <AuthSubmitButton>Sign Up</AuthSubmitButton>
    </AuthForm>
  );
};

export default SignupForm;
