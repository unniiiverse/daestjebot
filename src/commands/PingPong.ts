import { bot } from '~/conf.js';
import { messageDTO } from '~/utils/DTOs.js';
import { ICommandProps } from '~/types/types.js';



/** Ping/Pong command */
export default async function PingPongCommand({ message }: ICommandProps) {
  const { chat, chatId } = messageDTO(message);

  await bot.sendMessage(chatId, `🏓 pong!`);
}