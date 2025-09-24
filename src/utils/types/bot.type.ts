import { Context, Scenes } from 'telegraf';

export interface BotSession extends Scenes.WizardSession {
  // Add your custom session properties here
  userData?: {
    id?: number;
    username?: string;
    first_name?: string;
    last_name?: string;
    language_code?: string;
  };
  currentAction?: string;
  // Add more session properties as needed
}

export interface BotContext extends Context {
  session: BotSession;
  scene: Scenes.SceneContextScene<BotContext, Scenes.WizardSessionData>;
  wizard: Scenes.WizardContextWizard<BotContext>;
}
