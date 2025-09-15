import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { prisma } from '@/lib/prisma';

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
});

export async function getCurrentUserColor() {
  // better-auth exposes a getSession on server via auth.api in Next route handlers,
  // but here we can query the database via the session cookie in route/layout where needed.
  // Simpler: use prisma session + user relation by reading cookie in the caller.
  // We'll implement this in the private layout directly using prisma for clarity.
  return null as never;
}
