import { BotUser } from './start.service';

export class StartFormatter {
  public getWelcomeMessage(user: BotUser): string {
    const greeting = `👋 Hello, ${user.firstName || user.username || 'there'}!`;

    return `
🎉 <b>Welcome to Our Awesome Bot!</b> 🎉

${greeting}

I'm here to help you with various tasks and provide you with amazing features.

✨ <b>What I can do:</b>
• 🤖 Automated tasks
• 📊 Data processing
• 🎯 Smart recommendations
• 📝 Note management
• 🔔 Reminders & notifications

Choose an option below to get started!
    `.trim();
  }

  public getAboutMessage(): string {
    return `
📖 <b>About This Bot</b>

🤖 <b>Bot Name:</b> Awesome Helper Bot
🔄 <b>Version:</b> 1.0.0
📅 <b>Launched:</b> ${new Date().getFullYear()}

🎯 <b>Features:</b>
• ✅ Fast and reliable
• 🔒 Secure and private
• 🎨 User-friendly interface
• ⚡ Quick responses

👨‍💻 <b>Developer:</b> Your Awesome Team
📧 <b>Support:</b> @support_username

💡 <b>Tip:</b> Use the menu to explore all features!
    `.trim();
  }

  public getMainMenuIntroduction(): string {
    return `
🚀 <b>Let's Get Started!</b>

You're all set! Here's what you can do next:

📋 <b>Main Menu Options:</b>
• 🏠 Home - Return to main menu
• ⚙️ Settings - Configure your preferences
• 📊 Stats - View your usage statistics
• ❓ Help - Get assistance

Use the keyboard below to navigate through the bot's features.

<b>Pro Tip:</b> Type /help anytime for assistance! 🆘
    `.trim();
  }

  public getErrorRetryMessage(): string {
    return `
❌ <b>Oops! Something went wrong</b>

We encountered an issue while processing your request.

Please try one of the following:
1. 🔄 Use /start to begin again
2. ⏰ Wait a moment and retry
3. 📧 Contact support if issue persists

We apologize for the inconvenience! 🙏
    `.trim();
  }

  public getUserStatsMessage(user: BotUser): string {
    const stats = [
      `🆔 <b>User ID:</b> ${user.id}`,
      user.username && `👤 <b>Username:</b> @${user.username}`,
      user.firstName && `📛 <b>First Name:</b> ${user.firstName}`,
      user.lastName && `📛 <b>Last Name:</b> ${user.lastName}`,
      user.languageCode && `🌐 <b>Language:</b> ${user.languageCode}`,
      user.isPremium && `⭐ <b>Premium:</b> ${user.isPremium ? 'Yes' : 'No'}`,
      `📅 <b>Registered:</b> ${user.registrationDate.toLocaleDateString()}`,
      `🕒 <b>Account Age:</b> ${this.getAccountAge(user.registrationDate)} days`,
    ]
      .filter(Boolean)
      .join('\n');

    return `
👤 <b>Your Profile</b>

${stats}

💡 <b>Note:</b> Your data is kept private and secure.
    `.trim();
  }

  private getAccountAge(registrationDate: Date): number {
    const diffTime = Math.abs(
      new Date().getTime() - registrationDate.getTime()
    );
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}
