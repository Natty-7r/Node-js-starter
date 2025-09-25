// import { BaAgent } from '@prisma/client';
// import { Context, Scenes } from 'telegraf';

// export interface BotSession extends Scenes.WizardSession {
//   ba?: BaAgent; // for auth
//   username?: string; //
//   currentAction?: string;
//   // Add more session properties as needed
// }

// export interface BotContext extends Context {
//   session: BotSession;
//   scene: Scenes.SceneContextScene<BotContext, Scenes.WizardSessionData>;
//   wizard: Scenes.WizardContextWizard<BotContext>;
// }

import { BaAgent } from '@prisma/client';
import { Context, Scenes } from 'telegraf';

export interface BotSessionData extends Scenes.WizardSessionData {
  // You can store additional scene-specific data here
  username?: string;
  currentAction?: string;
}

export interface BotSession extends Scenes.WizardSession {
  ba?: BaAgent;
  __scenes?: BotSessionData; // optional, Telegraf expects __scenes
}

export interface BotContext extends Context {
  session: BotSession;
  scene: Scenes.SceneContextScene<BotContext, BotSessionData>;
  wizard: Scenes.WizardContextWizard<BotContext>;
}

export interface TelegramUser {
  id: number;
  is_bot: boolean;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}
