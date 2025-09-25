import * as bcrypt from 'bcrypt';
import prisma from '../src/libs/prisma.service';

async function main() {
  const hash = await bcrypt.hash('password123', 10);
  await prisma.baAgent.create({
    data: {
      username: 'agent1',
      password: hash,
      fullName: 'John Doe',
    },
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
