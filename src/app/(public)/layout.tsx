import { cookies } from 'next/headers';
import { HeaderLogin, HeaderNav } from '@/components/site/header';
import { Container } from '@/components/wrapper/container';
import Main from '@/components/wrapper/main';

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('better-auth.session_token');

  return (
    <>
      {sessionToken ? <HeaderNav /> : <HeaderLogin />}
      <Main>
        <Container>{children}</Container>
      </Main>
    </>
  );
};

export default Layout;
