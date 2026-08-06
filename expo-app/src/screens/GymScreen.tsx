import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Alert, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SessionHeader } from '../components/SessionHeader';
import { chestExercises } from '../data/trainingData';
import { loadPersonalRecords, savePersonalRecord } from '../services/storage';
import { colors, radii, spacing } from '../theme';
import { PersonalRecords } from '../types';

type Props = {
  onExit: () => void;
};

export function GymScreen({ onExit }: Props) {
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [load, setLoad] = useState(chestExercises[0].startingLoad);
  const [repetitions, setRepetitions] = useState(chestExercises[0].repetitions);
  const [records, setRecords] = useState<PersonalRecords>({});
  const [restEndsAt, setRestEndsAt] = useState<number | null>(null);
  const [restRemaining, setRestRemaining] = useState(0);

  const currentExercise = chestExercises[exerciseIndex];

  useEffect(() => {
    loadPersonalRecords().then(setRecords).catch(() => setRecords({}));
  }, []);

  useEffect(() => {
    if (!restEndsAt) {
      return undefined;
    }

    const updateRest = () => {
      const remaining = Math.max(0, Math.ceil((restEndsAt - Date.now()) / 1000));
      setRestRemaining(remaining);
      if (remaining === 0) {
        setRestEndsAt(null);
      }
    };

    updateRest();
    const timer = setInterval(updateRest, 1000);
    return () => clearInterval(timer);
  }, [restEndsAt]);

  const completeSet = async () => {
    const previousRecord = records[currentExercise.id] ?? 0;
    if (load > previousRecord) {
      await savePersonalRecord(currentExercise.id, load);
      setRecords((current) => ({ ...current, [currentExercise.id]: load }));
      Alert.alert('Novo PR!', `${load} kg no ${currentExercise.name}.`);
    }

    if (currentSet < currentExercise.sets) {
      setCurrentSet((value) => value + 1);
      beginRest();
      return;
    }

    if (exerciseIndex < chestExercises.length - 1) {
      const nextIndex = exerciseIndex + 1;
      const nextExercise = chestExercises[nextIndex];
      setExerciseIndex(nextIndex);
      setCurrentSet(1);
      setLoad(nextExercise.startingLoad);
      setRepetitions(nextExercise.repetitions);
      beginRest();
      return;
    }

    Alert.alert('Treino concluído', 'Todas as séries foram registradas.', [
      { text: 'Finalizar', onPress: onExit },
    ]);
  };

  const beginRest = () => {
    const end = Date.now() + 90_000;
    setRestEndsAt(end);
    setRestRemaining(90);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.root}>
        <SessionHeader eyebrow="Academia" title="Treino de peito" onBack={onExit} />

        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View>
            <Text style={styles.eyebrow}>EXERCÍCIO {exerciseIndex + 1} DE {chestExercises.length}</Text>
            <Text style={styles.exerciseName}>{currentExercise.name}</Text>
          </View>

          <View style={styles.setCard}>
            <View style={styles.setMeta}>
              <Text style={styles.metaText}>Série {currentSet} de {currentExercise.sets}</Text>
              <Text style={styles.metaText}>Meta: {currentExercise.repetitions} reps</Text>
            </View>

            <ValueStepper
              title="Carga"
              value={`${load} kg`}
              onDecrease={() => setLoad((value) => Math.max(0, value - 2))}
              onIncrease={() => setLoad((value) => value + 2)}
            />

            <View style={styles.divider} />

            <ValueStepper
              title="Repetições"
              value={String(repetitions)}
              onDecrease={() => setRepetitions((value) => Math.max(1, value - 1))}
              onIncrease={() => setRepetitions((value) => value + 1)}
            />
          </View>

          <View style={styles.recordHint}>
            <MaterialCommunityIcons name="trophy-outline" size={22} color={colors.orangeBright} />
            <Text style={styles.recordText}>
              PR atual: {records[currentExercise.id] ? `${records[currentExercise.id]} kg` : 'ainda não registrado'}
            </Text>
          </View>
        </ScrollView>

        <Pressable
          accessibilityRole="button"
          disabled={restEndsAt !== null}
          onPress={() => void completeSet()}
          style={({ pressed }) => [
            styles.completeButton,
            pressed && styles.pressed,
            restEndsAt !== null ? styles.disabled : undefined,
          ]}
        >
          <MaterialCommunityIcons
            name={restEndsAt ? 'timer-outline' : 'check'}
            size={23}
            color={colors.black}
          />
          <Text style={styles.completeText}>
            {restEndsAt ? `Descanso · ${formatTime(restRemaining)}` : 'Concluir série'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function ValueStepper({
  title,
  value,
  onDecrease,
  onIncrease,
}: {
  title: string;
  value: string;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  return (
    <View style={styles.stepper}>
      <Text style={styles.stepperTitle}>{title.toUpperCase()}</Text>
      <View style={styles.stepperRow}>
        <StepperButton icon="minus" label={`Diminuir ${title.toLowerCase()}`} onPress={onDecrease} />
        <Text style={styles.stepperValue}>{value}</Text>
        <StepperButton icon="plus" label={`Aumentar ${title.toLowerCase()}`} onPress={onIncrease} />
      </View>
    </View>
  );
}

function StepperButton({
  icon,
  label,
  onPress,
}: {
  icon: 'minus' | 'plus';
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.stepperButton}>
      <MaterialCommunityIcons name={icon} size={23} color={colors.text} />
    </Pressable>
  );
}

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  root: {
    flex: 1,
    padding: 18,
    gap: spacing.lg,
  },
  scroll: {
    flex: 1,
  },
  content: {
    gap: spacing.lg,
    paddingBottom: 20,
  },
  eyebrow: {
    color: colors.orangeBright,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
    marginBottom: 5,
  },
  exerciseName: {
    color: colors.text,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  setCard: {
    gap: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.large,
    backgroundColor: colors.surface,
  },
  setMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaText: {
    color: colors.muted,
    fontSize: 11,
  },
  stepper: {
    alignItems: 'center',
    gap: 12,
  },
  stepperTitle: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  stepperButton: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.medium,
    backgroundColor: colors.raised,
  },
  stepperValue: {
    flex: 1,
    color: colors.text,
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  divider: {
    height: 1,
    backgroundColor: colors.line,
  },
  recordHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 4,
  },
  recordText: {
    color: colors.muted,
    fontSize: 12,
  },
  completeButton: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    borderRadius: 19,
    backgroundColor: colors.orange,
  },
  completeText: {
    color: colors.black,
    fontSize: 16,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  pressed: {
    opacity: 0.72,
  },
  disabled: {
    opacity: 0.78,
  },
});
