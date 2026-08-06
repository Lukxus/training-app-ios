import AsyncStorage from '@react-native-async-storage/async-storage';
import { PersonalRecords } from '../types';

const PERSONAL_RECORDS_KEY = '@training-app/personal-records';

export async function loadPersonalRecords(): Promise<PersonalRecords> {
  const stored = await AsyncStorage.getItem(PERSONAL_RECORDS_KEY);
  if (!stored) {
    return {};
  }

  try {
    return JSON.parse(stored) as PersonalRecords;
  } catch {
    return {};
  }
}

export async function savePersonalRecord(exerciseId: string, load: number): Promise<void> {
  const records = await loadPersonalRecords();
  records[exerciseId] = Math.max(records[exerciseId] ?? 0, load);
  await AsyncStorage.setItem(PERSONAL_RECORDS_KEY, JSON.stringify(records));
}

