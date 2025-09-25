import { MiddlewareFn } from 'telegraf';
import authService from '../modules/auth/auth.service';
import { SCENE_NAME } from '../utils/contants/base.contant';
import { findSender, getMessage } from '../utils/helpers/chat.helper';
import { BotContext } from '../utils/types/bot.type';

const publicyAllowedMessages: string[] = ['/login', '/logout'];
const publicyAllowedScenes: string[] = [SCENE_NAME.AUTH];

const hasPublicAccess = (ctx: BotContext): boolean => {
  const message = getMessage(ctx);
  const currentScene = ctx?.session?.__scenes?.current;
  if (publicyAllowedMessages.includes(message.value)) return true;
  if (
    typeof currentScene == 'string' &&
    publicyAllowedScenes.includes(currentScene)
  )
    return true;
  return false;
};

export const authMiddleware: MiddlewareFn<BotContext> = async (ctx, next) => {
  const sender = findSender(ctx);
  const message = getMessage(ctx);
  const session = await authService.getSession(sender.id);

  if (!session) {
    if (hasPublicAccess(ctx)) return next();
    await ctx.reply('⚠️ Please login first using /login');
    return;
  }

  // ctx.session.ba = session.agent;
  return next();
};
