import { Express } from 'express';
import { Scenes, session, Telegraf } from 'telegraf';
import { message } from 'telegraf/filters';
import { logger, LoggerService } from '../libs/logger';
import { botActivityInterceptor } from '../middleware/bot-activity-interceptor';
import botErrorFilter from '../middleware/bot-error.flter';
import { startScene } from '../modules/mainmenu/start/start.scene';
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
    this.bot.catch(botErrorFilter);
  }

  private setupMiddlewares(): void {
    this.bot.use(session());
  }

  private setupScenes(): void {
    const stage = new Scenes.Stage([startScene]);
    this.bot.use(stage.middleware());
    // this.bot.use(mainMenuScene.middleware());
    // You can add more scenes here as you create them
  }

  private setupHandlers(): void {
    // Start command handler
    this.bot.start(async (ctx) => {
      await ctx.scene.enter('start-scene');
    });

    // Help command handler
    this.bot.help(async (ctx) => {
      await ctx.reply('🤖 Welcome to the bot! Use /start to begin.');
    });

    // Text message handler
    this.bot.on(message('text'), async (ctx) => {
      // If not in any scene, show main menu
      if (!ctx.session.__scenes?.current) {
        await ctx.scene.enter('main-menu-scene');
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
