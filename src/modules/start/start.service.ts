import { User } from 'telegraf/types';

export interface BotUser {
  id: number;
  username?: string;
  firstName?: string;
  lastName?: string;
  languageCode?: string;
  isPremium?: boolean;
  registrationDate: Date;
}

export class StartService {
  public processUserData(user: User | undefined): BotUser {
    if (!user) {
      throw new Error('User data is required');
    }

    return {
      id: user.id,
      username: user.username,
      firstName: user.first_name,
      lastName: user.last_name,
      languageCode: user.language_code,
      isPremium: user.is_premium,
      registrationDate: new Date(),
    };
  }

  public validateUser(user: BotUser): boolean {
    return !!user.id && !!user.registrationDate;
  }

  public getUserGreeting(user: BotUser): string {
    const name = user.firstName || user.username || 'there';
    return `👋 Hello, ${name}!`;
  }

  public getUserStats(user: BotUser): string {
    const stats = [
      `🆔 ID: ${user.id}`,
      user.username && `👤 Username: @${user.username}`,
      user.firstName && `📛 First Name: ${user.firstName}`,
      user.lastName && `📛 Last Name: ${user.lastName}`,
      user.languageCode && `🌐 Language: ${user.languageCode}`,
      user.isPremium && `⭐ Premium: ${user.isPremium ? 'Yes' : 'No'}`,
      `📅 Registered: ${user.registrationDate.toLocaleDateString()}`,
    ]
      .filter(Boolean)
      .join('\n');

    return stats;
  }

  public shouldShowTutorial(user: BotUser): boolean {
    // Logic to determine if user needs tutorial
    // For example, check if user is new or hasn't completed tutorial
    return true; // Always show for demo
  }
}
