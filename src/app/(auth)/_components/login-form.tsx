'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/elements/password-input';
import {
  loginSchema,
  type LoginSchemaType,
} from '@/app/(auth)/_validations/login-schema';
import { loginMutation } from '@/app/(auth)/_actions/login-mutation';
import {
  AuthForm,
  AuthFieldWrapper,
  AuthSubmitButton,
  ErrorMessage,
} from '@/app/(auth)/_components/elements';

const LoginForm = () => {
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
    reValidateMode: 'onSubmit',
  });

  const onSubmit = async (values: LoginSchemaType) => {
    setFormError(null);

    // Normalize
    const normalized = {
      email: values.email.trim().toLowerCase(),
      password: values.password.trim(),
    };

    const formData = new FormData();
    formData.set('email', normalized.email);
    formData.set('password', normalized.password);

    const result = await loginMutation(formData);
    if (!result.success) {
      if (result.fieldErrors) {
        if (result.fieldErrors.email?.length) {
          setError('email', { message: result.fieldErrors.email[0] });
        }
        if (result.fieldErrors.password?.length) {
          setError('password', { message: result.fieldErrors.password[0] });
        }
      }
      // Globaler Fehler
      if (result.formError) {
        setFormError(result.formError);
      }
      return;
    }
  };

  return (
    <AuthForm handleSubmit={handleSubmit(onSubmit)}>
      <AuthFieldWrapper>
        <Label htmlFor='email'>Email</Label>
        <Input
          type='email'
          id='email'
          aria-invalid={!!errors.email}
          {...register('email')}
        />
        {errors.email && <ErrorMessage errorMessage={errors.email.message} />}
      </AuthFieldWrapper>

      <AuthFieldWrapper>
        <Label htmlFor='password'>Password</Label>
        <PasswordInput
          id='password'
          aria-invalid={!!errors.password}
          {...register('password')}
        />
        {errors.password && (
          <ErrorMessage errorMessage={errors.password.message} />
        )}
      </AuthFieldWrapper>

      {formError && <ErrorMessage errorMessage={formError} />}

      <AuthSubmitButton>
        {isSubmitting ? 'Bitte warten…' : 'Login'}
      </AuthSubmitButton>
    </AuthForm>
  );
};

export default LoginForm;
