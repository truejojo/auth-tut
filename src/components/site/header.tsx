'use client';

import Link from 'next/link';
import { LogIn } from 'lucide-react';

import Nav from '@/components/site/nav';
import { ContainerLarge } from '@/components/wrapper/container';
import Logo from '@/components/site/logo';
import LogoutButton from '@/app/(auth)/_components/logout-button';
import { ChildrenProp } from '@/types/fundamentals';

const Header = ({ children }: ChildrenProp) => {
  return (
    <header className='bg-emerald-600 py-2'>
      <ContainerLarge className='flex justify-between items-center gap-4'>
        <div className='flex items-baseline gap-2'>
          <Logo />
        </div>
        {children}
      </ContainerLarge>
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
      <LogoutButton />
    </Header>
  );
};

export { Header, HeaderLogin, HeaderNav };
