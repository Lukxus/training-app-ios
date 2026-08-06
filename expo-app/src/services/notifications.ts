import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { RunStage } from '../types';
import { stageCopy } from '../data/trainingData';

const RUN_NOTIFICATION_IDS_KEY = '@training-app/run-notification-ids';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('running-alerts', {
      name: 'Alertas de corrida',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 350, 150, 350],
      lightColor: '#FF6A00',
    });
  }

  const current = await Notifications.getPermissionsAsync();
  if (current.status === 'granted') {
    return true;
  }

  const requested = await Notifications.requestPermissionsAsync();
  return requested.status === 'granted';
}

export async function cancelRunNotifications(): Promise<void> {
  const stored = await AsyncStorage.getItem(RUN_NOTIFICATION_IDS_KEY);
  if (!stored) {
    return;
  }

  const identifiers = JSON.parse(stored) as string[];
  await Promise.all(
    identifiers.map((identifier) =>
      Notifications.cancelScheduledNotificationAsync(identifier).catch(() => undefined),
    ),
  );
  await AsyncStorage.removeItem(RUN_NOTIFICATION_IDS_KEY);
}

export async function scheduleRunNotifications(stages: RunStage[]): Promise<number> {
  const allowed = await requestNotificationPermission();
  if (!allowed) {
    throw new Error('Permita notificações para receber os alertas no relógio Xiaomi.');
  }

  await cancelRunNotifications();

  const identifiers: string[] = [];
  let elapsedSeconds = 0;

  for (let index = 0; index < stages.length; index += 1) {
    const currentStage = stages[index];

    if (index > 0) {
      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: currentStage.title.toUpperCase(),
          body: stageCopy[currentStage.kind],
          sound: true,
          data: { route: 'run', stageId: currentStage.id },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: Math.max(1, elapsedSeconds),
          channelId: Platform.OS === 'android' ? 'running-alerts' : undefined,
        },
      });
      identifiers.push(identifier);
    }

    elapsedSeconds += currentStage.durationSeconds;
  }

  await AsyncStorage.setItem(RUN_NOTIFICATION_IDS_KEY, JSON.stringify(identifiers));
  return identifiers.length;
}

export async function scheduleNotificationTest(): Promise<void> {
  const allowed = await requestNotificationPermission();
  if (!allowed) {
    throw new Error('Permissão de notificações não concedida.');
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'TESTE DE ALERTA',
      body: 'Se esta mensagem aparecer no relógio, o espelhamento está funcionando.',
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
      channelId: Platform.OS === 'android' ? 'running-alerts' : undefined,
    },
  });
}
