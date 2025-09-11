import { cookies } from 'next/headers';
import { HeaderLogin, HeaderNav } from '@/components/site/header';
import { Container } from '@/components/wrapper/container';

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('better-auth.session_token');

  return (
    <>
      {sessionToken ? <HeaderNav /> : <HeaderLogin />}
      <main>
        <Container>{children}</Container>
      </main>
    </>
  );
};

export default Layout;
