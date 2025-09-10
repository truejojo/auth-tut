'use client';

import { LogOut } from 'lucide-react';
import { signOut } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

const LogoutButton = () => {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    router.push('/');
  };

  return (
    <button type='button' title='Logout' onClick={handleLogout}>
      <LogOut />
    </button>
  );
};

export default LogoutButton;
