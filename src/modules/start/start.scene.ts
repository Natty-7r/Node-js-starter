import { Scenes } from 'telegraf';
import { SCENE_NAME } from '../../utils/contants/base.contant';
import { BotContext } from '../../utils/types/bot.type';
import { StartFormatter } from './start.formatter';
import { StartService } from './start.service';

export class StartScene {
  private scene: Scenes.WizardScene<BotContext>;
  private startService: StartService;
  private startFormatter: StartFormatter;

  constructor() {
    this.startService = new StartService();
    this.startFormatter = new StartFormatter();
    this.scene = this.createScene();
  }

  private createScene(): Scenes.WizardScene<BotContext> {
    const scene = new Scenes.WizardScene<BotContext>(
      SCENE_NAME.START,
      // Step 1: Welcome message and user registration
      async (ctx) => {
        try {
          const user = this.startService.processUserData(ctx.from);
          const welcomeMessage = this.startFormatter.getWelcomeMessage(user);

          await ctx.reply(welcomeMessage, {
            parse_mode: 'HTML',
            reply_markup: {
              inline_keyboard: [
                [{ text: '🚀 Get Started', callback_data: 'start_continue' }],
                [{ text: 'ℹ️ About Bot', callback_data: 'start_about' }],
              ],
            },
          });

          return ctx.wizard.next();
        } catch (error) {
          await ctx.reply(
            '❌ Error processing your request. Please try again.'
          );
          return ctx.scene.leave();
        }
      },

      // Step 2: Handle user choice
      async (ctx) => {
        if (ctx.updateType === 'callback_query') {
          const data = (ctx.update as any).callback_query.data;

          if (data === 'start_continue') {
            await ctx.answerCbQuery();
            const mainMenuMessage =
              this.startFormatter.getMainMenuIntroduction();
            await ctx.reply(mainMenuMessage, {
              parse_mode: 'HTML',
            });
            return ctx.scene.enter('main-menu-scene');
          }

          if (data === 'start_about') {
            await ctx.answerCbQuery();
            const aboutMessage = this.startFormatter.getAboutMessage();
            await ctx.reply(aboutMessage, {
              parse_mode: 'HTML',
              reply_markup: {
                inline_keyboard: [
                  [
                    {
                      text: '⬅️ Back to Start',
                      callback_data: 'back_to_start',
                    },
                  ],
                ],
              },
            });
            return ctx.wizard.next();
          }
        }

        await ctx.reply('Please use the buttons below to navigate.');
      },

      // Step 3: About section handling
      async (ctx) => {
        if (ctx.updateType === 'callback_query') {
          const data = (ctx.update as any).callback_query.data;

          if (data === 'back_to_start') {
            await ctx.answerCbQuery();
            const user = this.startService.processUserData(ctx.from);
            const welcomeMessage = this.startFormatter.getWelcomeMessage(user);

            await ctx.reply(welcomeMessage, {
              parse_mode: 'HTML',
              reply_markup: {
                inline_keyboard: [
                  [{ text: '🚀 Get Started', callback_data: 'start_continue' }],
                  [{ text: 'ℹ️ About Bot', callback_data: 'start_about' }],
                ],
              },
            });

            return ctx.wizard.selectStep(1);
          }
        }

        await ctx.reply('Use the back button to return to the start menu.');
      }
    );

    // Handle direct messages during start scene
    scene.on('text', async (ctx) => {
      await ctx.reply(
        'Please use the buttons to navigate through the start process. 🎯'
      );
    });

    return scene;
  }

  public getScene(): Scenes.WizardScene<BotContext> {
    return this.scene;
  }

  public getSceneName(): string {
    return SCENE_NAME.START;
  }
}

// Export singleton instance
export const startScene = new StartScene().getScene();
