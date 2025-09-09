import Link from 'next/link';
import { LogIn } from 'lucide-react';
import Nav from '@/components/site/nav';

const Header = ({ children }: { children: React.ReactNode }) => {
  return (
    <header>
      <span>Logo</span>
      {children}
    </header>
  );
};

const HeaderLogin = () => {
  return (
    <Header>
      <Link href='/login'>
        <LogIn />
      </Link>
    </Header>
  );
};

const HeaderNav = () => {
  return (
    <Header>
      <Nav />
    </Header>
  );
};

export { HeaderLogin, HeaderNav };
