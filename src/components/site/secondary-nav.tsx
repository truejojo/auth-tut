'use client';
import Link from 'next/link';

const navItems = [
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
  { name: 'Impressum', href: '/impressum' },
];
const SecondaryNav = () => {
  return (
    <nav>
      <ul className='flex gap-4'>
        {navItems.map((item) => (
          <li key={item.name}>
            <Link href={item.href}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default SecondaryNav;
