'use client';

import { useSession } from '@/lib/auth-client';

const useUserName = () => {
  const { data: session } = useSession();
  return session?.user?.name ?? null;
};
export { useUserName };
