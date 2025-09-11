import LoginForm from '@/app/(auth)/_components/login-form';
import { H1 } from '@/components/elements/headlines';
import LinkElement from '@/components/elements/link';

const LoginPage = () => {
  return (
    <>
      <H1>Login</H1>
      <LoginForm />
      <p>
        Noch keinen Account?{' '}
        <LinkElement href='/signup'>Hier registrieren!</LinkElement>
      </p>
    </>
  );
};

export default LoginPage;
