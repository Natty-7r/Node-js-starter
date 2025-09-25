import { logger } from '../../libs/logger';
import { BotContext, TelegramUser } from '../types/bot.type';

export const findSender = (ctx: BotContext | any): TelegramUser => {
  let sender;
  if (ctx?.callbackQuery) sender = ctx?.callbackQuery?.from;
  if (ctx?.inline_query) sender = ctx?.inline_query?.from;
  if (ctx?.message) sender = ctx?.message?.from;
  if (ctx?.update.inline_query) sender = ctx?.update.inline_query?.from;
  return sender;
};

export type MessageTrace = {
  messsageType: string;
  messageId: number;
  value: string;
};
export const getMessage = (ctx: BotContext | any): MessageTrace => {
  let message: MessageTrace = {
    messsageType: 'unknown',
    value: '',
    messageId: 0,
  };
  if (ctx?.callbackQuery)
    message = {
      messsageType: 'callback',
      value: ctx?.callbackQuery.data,
      messageId: ctx?.callbackQuery.message_id,
    };

  if (ctx?.inline_query)
    message = {
      messsageType: 'inline_query',
      value: ctx?.inline_query,
      messageId: ctx?.inline_query.message_id,
    };

  if (ctx?.message)
    message = {
      messsageType: 'text',
      value: ctx?.message.text,
      messageId: ctx?.message.message_id,
    };
  if (ctx?.update.inline_query)
    message = {
      messsageType: 'update_inline_query',
      value: ctx?.update.inline_query.query,
      messageId: ctx?.update.inline_query.message_id,
    };

  return message;
};

export const deleteBotMessageWithDelay = async (
  ctx: BotContext,
  messageId: number,
  delayMs: number = 3000
): Promise<void> => {
  setTimeout(async () => {
    try {
      await ctx.deleteMessage(messageId);
    } catch (error) {
      logger.error('Could not delete bot message:');
    }
  }, delayMs);
};
