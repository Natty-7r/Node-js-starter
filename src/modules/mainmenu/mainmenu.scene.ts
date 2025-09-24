// import { Scenes } from 'telegraf';
// import { BotContext } from '../types/bot.types';
// import { startService } from '../services/start.service';
// import { startFormatter } from '../formatters/start.formatter';

// export const startScene = new Scenes.WizardScene<BotContext>(
//   'start-scene',
//   async (ctx) => {
//     try {
//       const userData = startService.processUserData(ctx.from);
//       const welcomeMessage = startFormatter.getWelcomeMessage(userData);

//       await ctx.reply(welcomeMessage, {
//         parse_mode: 'HTML',
//         reply_markup: {
//           inline_keyboard: [
//             [{ text: '🚀 Get Started', callback_data: 'start_main_menu' }],
//           ],
//         },
//       });

//       return ctx.wizard.next();
//     } catch (error) {
//       await ctx.reply('❌ Error processing your request. Please try again.');
//       return ctx.scene.leave();
//     }
//   }
// );

// // Add action handler for the button
// startScene.action('start_main_menu', async (ctx) => {
//   await ctx.answerCbQuery();
//   await ctx.scene.enter('main-menu-scene');
// });
