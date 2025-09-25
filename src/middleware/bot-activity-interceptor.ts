import { v4 as uuidv4 } from 'uuid';
import { logger } from '../libs/logger';
import { findSender, getMessage } from '../utils/helpers/chat.helper';
import { BotContext } from '../utils/types/bot.type';

export const botActivityInterceptor = (ctx: BotContext, next: any) => {
  try {
    const sender = findSender(ctx);
    const messageTrace = getMessage(ctx);

    const startTime = Date.now();

    const responseTime = Date.now() - startTime;
    const loggerResponse = {
      id: uuidv4(),
      messageType: messageTrace.messsageType,
      message: messageTrace.value || 'Non-text message',
      telegramId: sender.id,
      timestamp: new Date().toISOString(),
      level: 'info',
      res: {},
      updateId: ctx.update.update_id,
      type: ctx.updateType,
      chatId: ctx.chat?.id,
      userId: ctx.from?.id,
      responseTime: `${responseTime}ms`,
      // message:
      //   ctx.message && 'text' in ctx.message
      //     ? ctx.message.text
      //     : 'Non-text message',
    };

    // logger.log('', {
    //   ...loggerResponse,
    // });

    next();
  } catch (error) {
    next(error);
  }
};
