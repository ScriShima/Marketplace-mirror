import messaging from '@react-native-firebase/messaging';

export default async (message: any) => {
  // Обработка фонового уведомления
  console.log('Фоновое уведомление:', message);

  // Опционально выполните другие действия по обработке уведомления

  // Для завершения задачи верните значение true
  return true;
};
