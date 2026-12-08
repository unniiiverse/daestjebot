import { bot } from '~/conf.js';
import { messageDTO } from '~/utils/DTOs.js';
import { ICommandProps } from '~/types/types.js';
import getGroup from '~/utils/get-group.js';
import { ToggleBirthdayNotificationsKeyboard } from '~/callback/group/ToggleBirthdayNotifications.js';
import { CHECK_isNotAdmin } from '~/utils/check-access.js';



/** Edit birthdays notify settings */
export default async function BirthdaysCommand({ message }: ICommandProps) {
  const { chat, chatId, from } = messageDTO(message);

  // Reject if non-admin user try to invoke command
  if (await CHECK_isNotAdmin(message)) return;

  const group = await getGroup(message);



  return await bot.sendMessage(chatId, `🍰 Налаштування сповіщень про дні народження учасників групи`, {
    reply_markup: {
      inline_keyboard: [
        ToggleBirthdayNotificationsKeyboard(group.variables.birthdays_notify)
      ]
    }
  });
}