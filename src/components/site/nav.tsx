'use client';
import Link from 'next/link';

const navItems = [
  { name: 'Games', href: '/games' },
  { name: 'Settings', href: '/settings' },
  { name: 'Dashboard', href: '/dashboard' },
];
const Nav = () => {
  return (
    <nav>
      <ul className='flex gap-4'>
        {navItems.map((item) => (
          <li key={item.name}>
            <Link href={item.href} className='uppercase tracking-wider'>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
