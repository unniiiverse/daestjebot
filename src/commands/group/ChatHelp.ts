import { bot } from '~/conf.js';
import { messageDTO } from '~/utils/DTOs.js';
import { ICommandProps } from '~/types/types.js';



/** Send chat help */
export default async function ChatHelpCommand({ message }: ICommandProps) {
  const { chat, chatId } = messageDTO(message);



  return await bot.sendMessage(chatId, `
=== 🌿 daestje bot help ===

Цей бот може відмічати всіх учасників групи та вітати їх з днем народження

/ping - 🏓 pong!
/birthdays - Редагувати сповіщення про дні народження учасників групи (👮)
/all - Згадати всіх учасників групи (всі/👮). Бот збереже відповідь на повідомлення з твого повідомлення
/pings - Редагувати доступ до /all (👮)

👮 - Команда доступна лише адміністраторам групи

===== 👾 by @kwzxu 👾 =====
    `);
}