import { PrismaClient } from '@prisma/client';

class PrismaService extends PrismaClient {
  constructor() {
    super();
  }
}

const prisma = new PrismaService();
export default prisma;
