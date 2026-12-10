import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

export const notificationService = {
  async scheduleDailyReminder(hour: number = 20, minute: number = 0): Promise<boolean> {
    if (!Capacitor.isNativePlatform()) return false;
    try {
      const perm = await LocalNotifications.requestPermissions();
      if (perm.display !== 'granted') return false;
      await LocalNotifications.schedule({
        notifications: [
          {
            id: 101,
            title: '¡Hora de tu racha en koreanGo! 🐯',
            body: 'Practica 5 minutos de Hangul y vocabulario coreano hoy.',
            schedule: { on: { hour, minute }, repeats: true }
          }
        ]
      });
      return true;
    } catch {
      return false;
    }
  }
};
