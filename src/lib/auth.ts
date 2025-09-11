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

// export async function getUserBySession(sessionToken: string) {
//   // Hole die Session aus der Datenbank
//   const session = await prisma.session.findUnique({
//     where: { sessionToken },
//     include: { user: true },
//   });
//   // session.user existiert jetzt!
//   return session?.user ?? null;
// }
