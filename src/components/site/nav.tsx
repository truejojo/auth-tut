'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Games', href: '/games' },
  { name: 'Settings', href: '/settings' },
  { name: 'Dashboard', href: '/dashboard' },
];

const Nav = () => {
  const pathname = usePathname();

  return (
    <nav>
      <ul className='flex gap-4'>
        {navItems.map((item) => (
          <li key={item.name}>
            {(() => {
              const isActive =
                pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'uppercase tracking-wider transition-colors duration-150 hover:opacity-80',
                    isActive && 'underline underline-offset-4 decoration-2',
                  )}
                >
                  {item.name}
                </Link>
              );
            })()}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
