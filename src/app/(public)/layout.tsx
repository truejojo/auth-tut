import { cookies } from 'next/headers';
import { HeaderLogin, HeaderNav } from '@/components/site/header';

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('better-auth.session_token');

  return (
    <>
      {sessionToken ? <HeaderNav /> : <HeaderLogin />}
      <main>{children}</main>
    </>
  );
};

export default Layout;
