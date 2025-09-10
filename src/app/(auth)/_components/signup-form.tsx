'use client';

import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { signupSchema } from '@/app/(auth)/_validations/signup-schema';
import { signupMutation } from '@/app/(auth)/_actions/signup-mutation';
import { loginMutation } from '../_actions/login-mutation';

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
      await loginMutation(formData);
    }
  }

  return (
    <form onSubmit={handleSubmit} className='max-w-sm w-full space-y-4'>
      <div className='space-y-2'>
        <Label htmlFor='name'>Name:</Label>
        <Input type='text' name='name' id='name' />
      </div>
      <div className='space-y-2'>
        <Label htmlFor='color'>Color:</Label>
        <Input type='text' name='color' id='color' />
      </div>
      <div className='space-y-2'>
        <Label htmlFor='email'>Email</Label>
        <Input type='email' id='email' name='email' />
      </div>

      <div className='space-y-2'>
        <Label htmlFor='password'>Password</Label>
        <Input type='password' id='password' name='password' />
      </div>

      {error && <div className='text-red-500'>{error}</div>}

      <Button type='submit' className='w-full'>
        Sign Up
      </Button>
    </form>
  );
};

export default SignupForm;
