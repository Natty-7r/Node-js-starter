import { Scenes } from 'telegraf';
import { BotContext } from '../../utils/types/bot.type';
import authService from './auth.service';
import { SCENE_NAME } from '../../utils/contants/base.contant';
import {
  deleteBotMessageWithDelay,
  findSender,
  getMessage,
} from '../../utils/helpers/chat.helper';

export class AuthScene {
  private scene: Scenes.WizardScene<BotContext>;

  constructor() {
    this.scene = this.createScene();
  }

  private createScene(): Scenes.WizardScene<BotContext> {
    const scene = new Scenes.WizardScene<BotContext>(
      SCENE_NAME.AUTH,

      // Step 1: Ask for username
      async (ctx) => {
        try {
          const sender = findSender(ctx);
          const session = await authService.getSession(sender.id);
          if (session) {
            await ctx.reply(
              `Hello ${session.agent.fullName}, You already have logged in`
            );
            return ctx.scene.leave();
          }
          await ctx.reply(
            `Hello, ${sender.first_name}, Please enter your username:`
          );
          return ctx.wizard.next();
        } catch (error) {
          await ctx.reply('❌ Error. Please try again later.');
          return ctx.scene.leave();
        }
      },

      // Step 2: Capture username & ask for password
      async (ctx) => {
        if (ctx.message && 'text' in ctx.message) {
          // Delete the user's username message
          const message = getMessage(ctx);
          ctx.scene.session.username = message.value.trim();
          await deleteBotMessageWithDelay(ctx, message.messageId);
          await ctx.reply('🔑 Now enter your password:');
          return ctx.wizard.next();
        }

        await ctx.reply('⚠️ Please enter a valid text username.');
      },

      // Step 3: Capture password & login
      async (ctx) => {
        if (ctx.message && 'text' in ctx.message) {
          // Delete the user's password message
          // await this.deleteUserMessage(ctx);

          const message = getMessage(ctx);
          const username = ctx.scene.session.username;
          ctx.scene.session.username = message.value.trim();
          const password = message.value.trim();
          await deleteBotMessageWithDelay(ctx, message.messageId);
          const sender = findSender(ctx);

          try {
            const result = await authService.login(
              username!,
              password,
              sender.id
            );

            await ctx.reply(result.message);

            if (result.success) {
              ctx.session.ba = result.agent; // store agent in session
            }

            return ctx.scene.leave();
          } catch (error) {
            await ctx.reply('❌ Login failed. Please try again.');
            return ctx.scene.leave();
          }
        }

        await ctx.reply('⚠️ Please enter a valid password.');
      }
    );

    return scene;
  }

  public getScene(): Scenes.WizardScene<BotContext> {
    return this.scene;
  }

  public getSceneName(): string {
    return SCENE_NAME.AUTH;
  }
}

// ✅ Export singleton instance
export const authScene = new AuthScene().getScene();
