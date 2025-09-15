import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { HeaderNav } from '@/components/site/header';
import { Container } from '@/components/wrapper/container';
import { prisma } from '@/lib/prisma';
import Main from '@/components/wrapper/main';

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('better-auth.session_token');

  if (!sessionToken) {
    redirect('/login');
  }

  // Load the session with user to get color
  const session = await prisma.session.findUnique({
    where: { token: sessionToken.value },
    include: { user: true },
  });

  return (
    <>
      <HeaderNav />
      <Main>
        <Container>{children}</Container>
      </Main>
    </>
  );
};

export default Layout;
