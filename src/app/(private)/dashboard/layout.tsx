import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
// import { getUserBySession } from '@/lib/auth'; // Hilfsfunktion, die User anhand Session holt

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('better-auth.session_token');
  if (!sessionToken) {
    redirect('/login');
  }

  // const user = await getUserBySession(sessionToken.value);
  // if (!user || user.role !== 'admin') {
  //   redirect('/games'); // oder Fehlerseite
  // }

  return <>{children}</>;
};

export default DashboardLayout;
