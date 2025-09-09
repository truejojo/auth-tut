import { HeaderNav } from '@/components/site/header';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <HeaderNav />
      <main>{children}</main>
    </div>
  );
};

export default Layout;
