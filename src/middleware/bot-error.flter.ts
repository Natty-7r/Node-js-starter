import { v4 as uuid } from 'uuid';
import { logger } from '../libs/logger';
import { findSender, getMessage } from '../utils/helpers/chat.helper';
import { parseStackTrace } from '../utils/helpers/parser.helper';
import { BotContext } from '../utils/types/bot.type';

const botErrorFilter = (error: unknown, ctx: BotContext | any) => {
  let stackInfo: any;
  const message = (error as any)?.message || 'Internal Server Error';
  const sender = findSender(ctx);
  const messageTrace = getMessage(ctx);
  const loggerResponse = {
    id: uuid(),
    messageType: messageTrace.messsageType,
    message: messageTrace.value,
    telegramId: sender.id,
    timestamp: new Date().toISOString(),
    error: (error as any).message,
    stack: (error as any).stack,
    updateId: ctx.update.update_id,
    userId: ctx.from?.id,
  };

  if (error instanceof Error) {
    stackInfo = parseStackTrace(error?.stack as string);
  }

  logger.log(typeof message !== 'string' ? (message as any).message : message, {
    ...stackInfo,
    ...loggerResponse,
  });
  return ctx.replyWithHTML(
    '<b>Something has went wrong</b>\n<i>please restart the bot and try again later </i> '
  );
};

export default botErrorFilter;
