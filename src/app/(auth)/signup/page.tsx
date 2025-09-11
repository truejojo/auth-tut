import SignupForm from '@/app/(auth)/_components/signup-form';
import { H1 } from '@/components/elements/headlines';
import LinkElement from '@/components/elements/link';

const SignupPage = () => {
  return (
    <>
      <H1>Registrieren</H1>
      <SignupForm />
      <p>
        Schon einen Account?{' '}
        <LinkElement href='/login'>Hier anmelden!</LinkElement>
      </p>
    </>
  );
};

export default SignupPage;
