'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { loginMutation } from '@/app/(auth)/_actions/login-mutation';
import {
  AuthForm,
  AuthFieldWrapper,
  AuthSubmitButton,
} from '@/app/(auth)/_components/elements';

const LoginForm = () => {
  async function handleSubmit(evt: React.FormEvent<HTMLFormElement>) {
    evt.preventDefault();

    const formData = new FormData(evt.currentTarget);

    const email = String(formData.get('email'));
    if (!email) return console.error('Please enter your email');

    const password = String(formData.get('password'));
    if (!password) return console.error('Please enter your password');

    await loginMutation(formData);
  }

  return (
    <AuthForm handleSubmit={handleSubmit}>
      <AuthFieldWrapper>
        <Label htmlFor='email'>Email</Label>
        <Input type='email' id='email' name='email' />
      </AuthFieldWrapper>

      <AuthFieldWrapper>
        <Label htmlFor='password'>Password</Label>
        <Input type='password' id='password' name='password' />
      </AuthFieldWrapper>

      <AuthSubmitButton>Login</AuthSubmitButton>
    </AuthForm>
  );
};

export default LoginForm;
