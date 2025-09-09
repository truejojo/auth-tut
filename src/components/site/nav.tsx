'use client';

import LogoutButton from '@/app/(auth)/_components/logout-button';
import Link from 'next/link';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Games', href: '/games' },
];
const Nav = () => {
  return (
    <nav>
      <ul>
        {navItems.map((item) => (
          <li key={item.name}>
            <Link href={item.href}>{item.name}</Link>
          </li>
        ))}
        <li>
          <LogoutButton />
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
