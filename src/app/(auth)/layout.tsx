import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { Header } from '@/components/site/header';
import Main from '@/components/wrapper/main';
import Center from '@/components/wrapper/center';

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('better-auth.session_token');

  if (sessionToken) {
    redirect('/games');
  }

  return (
    <>
      <Header />
      <Main>
        <Center>
          <div className='bg-emerald-200 py-10 px-6 space-y-8 rounded-lg shadow-lg'>
            {children}
          </div>
        </Center>
      </Main>
    </>
  );
};

export default Layout;
