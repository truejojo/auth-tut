import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('better-auth.session_token');
  if (!sessionToken) {
    redirect('/login');
  }

  // check if user and if user is admin

  return <>{children}</>;
};

export default DashboardLayout;
