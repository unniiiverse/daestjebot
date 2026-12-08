import { ToggleBirthdayNotifyKeyboard } from '~/callback/pm/ToggleBirthdayNotify.js';
import { bot } from '~/conf.js';
import { ICommandProps } from '~/types/types.js';
import { messageDTO } from '~/utils/DTOs.js';



/** Manage notify about birthday notyfi from mutual contacts */
export default async function BirthdayNotifyCommand({ message, user }: ICommandProps) {
  if (!user) return;

  const { chat, chatId, from, text } = messageDTO(message);



  await bot.sendMessage(chatId, `🍰 Отримувати сповіщення за 3 дні до дня народження когось, з ким ти знаходишся в одній групі?`, {
    reply_markup: {
      inline_keyboard: [
        ToggleBirthdayNotifyKeyboard(user.variables.recieve_birthday_notifications)
      ]
    }
  });
}