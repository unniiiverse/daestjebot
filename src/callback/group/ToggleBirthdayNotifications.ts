import { InlineKeyboardButton } from 'node-telegram-bot-api';
import { bot } from '~/conf.js';
import { ICommandProps } from '~/types/types.js';
import { CHECK_isNotAdmin } from '~/utils/check-access.js';
import getGroup from '~/utils/get-group.js';
import { callbackType } from '~/utils/utils.js';



export default async function ToggleBirthdayNotifications({ message, user, query }: ICommandProps, enabled: boolean) {
  if (!user || !query) return;

  if (await CHECK_isNotAdmin(message, query.id)) return;

  const group = await getGroup(message);

  group.variables.birthdays_notify = enabled;
  group.markModified('variables');

  await group.save();

  await bot.answerCallbackQuery(query.id, {
    text: enabled ? `🍰 Сповіщення про дні народження учасників в цій групі увімкнено` : `❌ Сповіщення про дні народження учасників в цій групі вимкнено`
  });



  return await bot.editMessageReplyMarkup({
    inline_keyboard: [
      ToggleBirthdayNotificationsKeyboard(enabled)
    ]
  }, {
    chat_id: message.chat.id,
    message_id: message.message_id
  });
}



export const ToggleBirthdayNotificationsKeyboard = (enabled: boolean): InlineKeyboardButton[] => [{
  text: enabled ? '❌ Вимкнути' : '✅ Увімкнути',
  callback_data: enabled ? callbackType('disable_birthday_notifications') : callbackType('enable_birthday_notifications')
}];