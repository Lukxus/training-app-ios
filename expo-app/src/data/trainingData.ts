import { Exercise, RunStage, ScheduledTraining } from '../types';

export const weekSchedule: ScheduledTraining[] = [
  {
    id: 'monday-chest',
    weekday: 2,
    weekdayLabel: 'Seg',
    date: 3,
    title: 'Treino de peito',
    kind: 'strength',
    time: '18:30',
  },
  {
    id: 'tuesday-run',
    weekday: 3,
    weekdayLabel: 'Ter',
    date: 4,
    title: 'Corrida no parque',
    kind: 'running',
    time: '07:00',
    companion: 'Tessie',
  },
  {
    id: 'wednesday-fitboxing',
    weekday: 4,
    weekdayLabel: 'Qua',
    date: 5,
    title: 'Fitboxing',
    kind: 'fitboxing',
    time: '19:00',
  },
  {
    id: 'thursday-legs',
    weekday: 5,
    weekdayLabel: 'Qui',
    date: 6,
    title: 'Treino de perna',
    kind: 'strength',
    time: '18:30',
  },
  {
    id: 'friday-back',
    weekday: 6,
    weekdayLabel: 'Sex',
    date: 7,
    title: 'Treino de costas',
    kind: 'strength',
    time: '18:30',
  },
  {
    id: 'saturday-run',
    weekday: 7,
    weekdayLabel: 'Sáb',
    date: 8,
    title: 'Corrida',
    kind: 'running',
    time: '08:00',
    companion: 'Chiara',
  },
];

export const chestExercises: Exercise[] = [
  { id: 'bench-press', name: 'Supino reto', sets: 4, repetitions: 8, startingLoad: 70 },
  { id: 'incline-press', name: 'Supino inclinado', sets: 3, repetitions: 10, startingLoad: 28 },
  { id: 'fly', name: 'Crucifixo', sets: 3, repetitions: 12, startingLoad: 16 },
  { id: 'triceps', name: 'Tríceps na polia', sets: 3, repetitions: 12, startingLoad: 32 },
];

const stage = (
  id: string,
  kind: RunStage['kind'],
  title: string,
  durationSeconds: number,
): RunStage => ({ id, kind, title, durationSeconds });

export const intervalRunPlan: RunStage[] = [stage('warmup', 'warmup', 'Aquecimento', 5 * 60)];

for (let repetition = 1; repetition <= 6; repetition += 1) {
  intervalRunPlan.push(stage(`effort-${repetition}`, 'effort', `Tiro ${repetition} de 6`, 60));
  intervalRunPlan.push(
    stage(`recovery-${repetition}`, 'recovery', `Recuperação ${repetition} de 6`, 2 * 60),
  );
}

intervalRunPlan.push(stage('cooldown', 'cooldown', 'Desaquecimento', 5 * 60));

export const stageCopy: Record<RunStage['kind'], string> = {
  warmup: 'Comece leve e prepare o corpo.',
  effort: 'TIRO AGORA — aumente o ritmo.',
  recovery: 'RECUPERAÇÃO — reduza o ritmo.',
  cooldown: 'Desacelere e finalize o treino.',
};

