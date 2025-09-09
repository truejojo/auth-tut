import {} from 'next/dist/server/app-render/dynamic-rendering';
import LoginForm from '@/app/(auth)/_components/login-form';

const LoginPage = () => {
  return (
    <div>
      <h1>LoginPage</h1>
      <LoginForm />
    </div>
  );
};

export default LoginPage;
