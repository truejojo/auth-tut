import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';

import { HeaderLogin } from '@/components/site/header';
import { Container } from '@/components/wrapper/container';
import Main from '@/components/wrapper/main';

const Home = async () => {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('better-auth.session_token');

  if (sessionToken) {
    redirect('/games');
  }

  return (
    <>
      <HeaderLogin />
      <Main>
        <Container>
          <h1>Welcome to the Home Page</h1>
          <p>This is a sample Next.js application with authentication.</p>
          <Link href='/login'>Go to Login</Link>
        </Container>
      </Main>
    </>
  );
};

export default Home;
