import { HeaderLogin, HeaderNav } from '@/components/site/header';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const isLoggedIn = false;

  return (
    <>
      {isLoggedIn ? <HeaderNav /> : <HeaderLogin />}
      <main>{children}</main>
    </>
  );
};

export default Layout;
