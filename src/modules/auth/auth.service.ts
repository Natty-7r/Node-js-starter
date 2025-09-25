import * as bcrypt from 'bcrypt';
import prisma from '../../libs/prisma.service';

export class AuthService {
  async login(username: string, password: string, telegramId: number) {
    const agent = await prisma.baAgent.findUnique({ where: { username } });
    if (!agent)
      return { success: false, message: '❌ Invalid username or password' };

    const valid = await bcrypt.compare(password, agent.password);
    if (!valid)
      return { success: false, message: '❌ Invalid username or password' };

    const existing = await prisma.baSession.findUnique({
      where: { telegramId },
    });
    if (existing) {
      return { success: true, message: '✅ Already logged in', agent };
    }

    await prisma.baSession.create({
      data: { telegramId, agentId: agent.id },
    });

    return { success: true, message: `✅ Welcome ${agent.fullName}`, agent };
  }

  async logout(telegramId: number) {
    await prisma.baSession.deleteMany({ where: { telegramId } });
    return { success: true, message: '👋 Logged out successfully' };
  }

  async getSession(telegramId: number) {
    return prisma.baSession.findFirst({
      where: { telegramId },
      include: { agent: true },
    });
  }
}

export default new AuthService();
