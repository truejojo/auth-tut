'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/elements/password-input';
import {
  signupSchema,
  type SignupSchemaType,
} from '@/app/(auth)/_validations/signup-schema';
import { colorOptions } from '@/lib/colors';
import { signupMutation } from '@/app/(auth)/_actions/signup-mutation';
import { signIn } from '@/lib/auth-client';
import {
  AuthForm,
  AuthFieldWrapper,
  AuthSubmitButton,
  ErrorMessage,
} from '@/app/(auth)/_components/elements';
import {
  Modal,
  ModalTrigger,
  ModalContent,
  ModalClose,
  ModalHeader,
  ModalTitle,
} from '@/components/ui/modal';

const SignupForm = () => {
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    setValue,
    watch,
  } = useForm<SignupSchemaType>({
    resolver: zodResolver(signupSchema),
    mode: 'onBlur',
    reValidateMode: 'onSubmit',
    defaultValues: {
      name: '',
      color: '',
      email: '',
      password: '',
    },
  });

  const [colorOpen, setColorOpen] = useState(false);
  const selectedColor = watch('color');

  const onSubmit = async (values: SignupSchemaType) => {
    setFormError(null);
    // Normalize inputs
    const normalized = {
      name: values.name.trim(),
      color: values.color.trim().toLowerCase(),
      email: values.email.trim().toLowerCase(),
      password: values.password.trim(),
    };

    const formData = new FormData();
    Object.entries(normalized).forEach(([k, v]) => formData.set(k, v));

    const result = await signupMutation(formData);
    if (!result.success) {
      if (result.fieldErrors) {
        if (result.fieldErrors.name?.length)
          setError('name', { message: result.fieldErrors.name[0] });
        if (result.fieldErrors.color?.length)
          setError('color', { message: result.fieldErrors.color[0] });
        if (result.fieldErrors.email?.length)
          setError('email', { message: result.fieldErrors.email[0] });
        if (result.fieldErrors.password?.length)
          setError('password', { message: result.fieldErrors.password[0] });
      }
      if (result.formError) setFormError(result.formError);
      return;
    }

    await signIn.email({
      email: normalized.email,
      password: normalized.password,
      callbackURL: '/games',
    });
  };

  return (
    <AuthForm handleSubmit={handleSubmit(onSubmit)}>
      <AuthFieldWrapper>
        <Label htmlFor='name'>Name:</Label>
        <Input
          type='text'
          id='name'
          aria-invalid={!!errors.name}
          {...register('name')}
        />
        {errors.name && <ErrorMessage errorMessage={errors.name.message} />}
      </AuthFieldWrapper>

      <AuthFieldWrapper>
        <Label>Farbe:</Label>
        <input type='hidden' id='color' {...register('color')} />

        <Modal open={colorOpen} onOpenChange={setColorOpen}>
          <ModalTrigger asChild>
            <button
              type='button'
              className='w-full rounded-md border px-3 py-2 flex items-center justify-between'
              aria-haspopup='dialog'
            >
              <span className='flex items-center gap-2'>
                <span
                  aria-hidden
                  className={`h-4 w-4 rounded-full ${
                    colorOptions.find((c) => c.value === selectedColor)
                      ?.swatch ?? 'bg-transparent border border-gray-900'
                  }`}
                />
                <span className='text-sm'>
                  {colorOptions.find((c) => c.value === selectedColor)?.label ||
                    'Farbe wählen'}
                </span>
              </span>
              <span className='text-xs text-muted-foreground'>Auswählen</span>
            </button>
          </ModalTrigger>

          <ModalContent>
            <ModalHeader>
              <ModalTitle className='flex items-center gap-2'>
                <span
                  aria-hidden
                  className='h-3.5 w-3.5 rounded-full border border-gray-700 bg-transparent'
                />
                Farbe auswählen
              </ModalTitle>
              <ModalClose asChild>
                <button
                  type='button'
                  className='text-sm text-gray-600 hover:text-gray-800'
                >
                  Schließen
                </button>
              </ModalClose>
            </ModalHeader>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2'>
              {colorOptions.map((opt) => (
                <button
                  type='button'
                  key={opt.value}
                  onClick={() => {
                    setValue('color', opt.value, {
                      shouldValidate: true,
                      shouldDirty: true,
                    });
                    setColorOpen(false);
                  }}
                  className={`flex items-center gap-2 rounded-md border p-2 hover:border-emerald-400 ${
                    selectedColor === opt.value ? 'ring-2 ring-emerald-500' : ''
                  }`}
                >
                  <span
                    aria-hidden
                    className={`h-4 w-4 rounded-full ${opt.swatch}`}
                  />
                  <span className='text-sm'>{opt.label}</span>
                </button>
              ))}
            </div>
          </ModalContent>
        </Modal>

        {errors.color && <ErrorMessage errorMessage={errors.color.message} />}
      </AuthFieldWrapper>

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
        {isSubmitting ? 'Bitte warten…' : 'Sign Up'}
      </AuthSubmitButton>
    </AuthForm>
  );
};

export default SignupForm;
