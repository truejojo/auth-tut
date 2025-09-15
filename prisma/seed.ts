import bcrypt from 'bcryptjs';
import { Role, Color } from '@/generated/prisma';
import { prisma } from '@/lib/prisma';

async function init() {
  // Bestehende User löschen
  await prisma.user.deleteMany();

  // Passwörter werden gehasht
  const passwordVi = await bcrypt.hash('vi1234', 10);
  const passwordZo = await bcrypt.hash('zo1234', 10);
  const passwordJo = await bcrypt.hash('jo1234', 10);

  // User und zugehörige Accounts anlegen
  const users = [
    {
      name: 'Vi',
      email: 'vi@vi.com',
      password: passwordVi,
      role: Role.user,
      color: Color.green,
    },
    {
      name: 'Zo',
      email: 'zo@zo.com',
      password: passwordZo,
      role: Role.user,
      color: Color.red,
    },
    {
      name: 'Jo',
      email: 'jo@jo.com',
      password: passwordJo,
      role: Role.admin,
      color: Color.blue,
    },
  ];

  for (const user of users) {
    const createdUser = await prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        role: user.role,
        color: user.color,
      },
    });

    await prisma.account.create({
      data: {
        id: crypto.randomUUID(),
        providerId: 'credentials',
        accountId: user.email,
        userId: createdUser.id,
        password: user.password,
      },
    });
  }

  console.log('Seed erfolgreich ausgeführt!');
}

init()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
