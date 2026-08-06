export type AppTab = 'home' | 'agenda' | 'history' | 'profile';
export type AppRoute = AppTab | 'run' | 'gym';

export type TrainingKind = 'strength' | 'running' | 'fitboxing' | 'mobility';

export type ScheduledTraining = {
  id: string;
  weekday: number;
  weekdayLabel: string;
  date: number;
  title: string;
  kind: TrainingKind;
  time: string;
  companion?: string;
};

export type RunStageKind = 'warmup' | 'effort' | 'recovery' | 'cooldown';

export type RunStage = {
  id: string;
  kind: RunStageKind;
  title: string;
  durationSeconds: number;
};

export type Exercise = {
  id: string;
  name: string;
  sets: number;
  repetitions: number;
  startingLoad: number;
};

export type PersonalRecords = Record<string, number>;

