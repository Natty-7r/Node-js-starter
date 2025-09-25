import { Express } from 'express';
import { Scenes, session, Telegraf } from 'telegraf';
import { message } from 'telegraf/filters';
import { logger, LoggerService } from '../libs/logger';
import { authMiddleware } from '../middleware/auth.middleware';
import { botActivityInterceptor } from '../middleware/bot-activity-interceptor';
import botErrorFilter from '../middleware/bot-error.flter';
import { authScene } from '../modules/auth/auth.scene';
import authService from '../modules/auth/auth.service';
import { startScene } from '../modules/start/start.scene';
import { BOT_COMMANDS, SCENE_NAME } from '../utils/contants/base.contant';
import { findSender } from '../utils/helpers/chat.helper';
import { BotContext } from '../utils/types/bot.type';
export class Bot {
  private bot: Telegraf<BotContext>;
  private logger: LoggerService;

  constructor(token: string) {
    this.bot = new Telegraf<BotContext>(token);
    this.bot.telegram.setWebhook(`${process.env.DOMAIN}/secret-path`);
    this.logger = new LoggerService();

    this.bot.use(botActivityInterceptor);
    this.setupMiddlewares();
    this.setupScenes();
    this.setupHandlers();

    this.bot.telegram.setMyCommands(
      BOT_COMMANDS.map((command) => ({
        command: command.name,
        description: command.description,
      }))
    );

    this.bot.catch(botErrorFilter);
  }

  private setupMiddlewares(): void {
    this.bot.use(session());
    this.bot.use(authMiddleware);
  }

  private setupScenes(): void {
    const stage = new Scenes.Stage([startScene, authScene]);
    this.bot.use(stage.middleware());
    // this.bot.use(mainMenuScene.middleware());
    // You can add more scenes here as you create them
  }

  private setupHandlers(): void {
    // Start command handler

    this.bot.start(async (ctx) => {
      await ctx.scene.enter('start-scene');
    });

    this.bot.command('login', (ctx) => ctx.scene.enter('auth-scene'));

    this.bot.command('logout', async (ctx) => {
      const sender = findSender(ctx);
      const result = await authService.logout(sender.id);
      await ctx.reply(result.message);
    });

    // this.bot.command('test', baAuthMiddleware, async (ctx) => {
    //   await ctx.reply(`🎉 You are logged in as ${ctx.session.ba.fullName}`);
    // });
    // Help command handler
    this.bot.help(async (ctx) => {
      await ctx.reply('🤖 Welcome to the bot! Use /start to begin.');
    });

    // Text message handler
    this.bot.on(message('text'), async (ctx) => {
      // If not in any scene, show main menu
      if (!ctx.session.__scenes?.current) {
        await ctx.scene.enter(SCENE_NAME.START);
      }
    });
  }

  public async launch(app: Express): Promise<void> {
    try {
      app.use(this.bot.webhookCallback('/secret-path'));
      logger.log('Telegram bot started successfully');

      // Enable graceful stop
      process.once('SIGINT', () => this.bot.stop('SIGINT'));
      process.once('SIGTERM', () => this.bot.stop('SIGTERM'));
    } catch (error) {
      this.logger.error('Failed to start Telegram bot', {
        error: error instanceof Error ? error.message : 'Unknown error',
      });
      throw error;
    }
  }

  public getBotInstance(): Telegraf<BotContext> {
    return this.bot;
  }
}

export const createBot = (token: string): Bot => {
  const bot = new Bot(token);

  return bot;
};
