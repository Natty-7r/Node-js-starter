import { BotContext } from '../types/bot.type';

export const findSender = (ctx: BotContext | any) => {
  let sender;
  if (ctx?.callbackQuery) sender = ctx?.callbackQuery?.from;
  if (ctx?.inline_query) sender = ctx?.inline_query?.from;
  if (ctx?.message) sender = ctx?.message?.from;
  if (ctx?.update.inline_query) sender = ctx?.update.inline_query?.from;
  return sender;
};

export type MessageTrace = {
  messsageType: string;
  value: string;
};
export const getMessage = (ctx: BotContext | any): MessageTrace => {
  let message: MessageTrace = {
    messsageType: 'unknown',
    value: '',
  };
  if (ctx?.callbackQuery)
    message = { messsageType: 'callback', value: ctx?.callbackQuery.data };

  if (ctx?.inline_query)
    message = { messsageType: 'inline_query', value: ctx?.inline_query };

  if (ctx?.message)
    message = { messsageType: 'text', value: ctx?.message.text };
  if (ctx?.update.inline_query)
    message = {
      messsageType: 'update_inline_query',
      value: ctx?.update.inline_query.query,
    };

  return message;
};
