import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useMemo, useState } from 'react';
import { Alert, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { SessionHeader } from '../components/SessionHeader';
import { intervalRunPlan, stageCopy } from '../data/trainingData';
import { cancelRunNotifications, scheduleRunNotifications } from '../services/notifications';
import { colors, radii, spacing } from '../theme';

type Props = {
  onExit: () => void;
};

export function RunScreen({ onExit }: Props) {
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [starting, setStarting] = useState(false);

  const totalDuration = useMemo(
    () => intervalRunPlan.reduce((total, stage) => total + stage.durationSeconds, 0),
    [],
  );

  const elapsedSeconds = startedAt ? Math.max(0, Math.floor((now - startedAt) / 1000)) : 0;
  const completed = elapsedSeconds >= totalDuration;

  let stageIndex = 0;
  let stageStart = 0;
  for (let index = 0; index < intervalRunPlan.length; index += 1) {
    const stageEnd = stageStart + intervalRunPlan[index].durationSeconds;
    if (elapsedSeconds < stageEnd) {
      stageIndex = index;
      break;
    }
    stageStart = stageEnd;
    stageIndex = Math.min(index + 1, intervalRunPlan.length - 1);
  }

  const currentStage = intervalRunPlan[stageIndex];
  const remainingSeconds = startedAt
    ? Math.max(0, stageStart + currentStage.durationSeconds - elapsedSeconds)
    : currentStage.durationSeconds;
  const progress = Math.min(1, elapsedSeconds / totalDuration);

  useEffect(() => {
    if (!startedAt || completed) {
      return undefined;
    }

    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [startedAt, completed]);

  const startRun = async () => {
    setStarting(true);
    try {
      const notificationCount = await scheduleRunNotifications(intervalRunPlan);
      const startTime = Date.now();
      setStartedAt(startTime);
      setNow(startTime);
      Alert.alert(
        'Corrida iniciada',
        `${notificationCount} alertas foram agendados. Você pode bloquear o iPhone.`,
      );
    } catch (error) {
      Alert.alert('Alertas não ativados', error instanceof Error ? error.message : 'Tente novamente.');
    } finally {
      setStarting(false);
    }
  };

  const stopRun = async () => {
    await cancelRunNotifications();
    setStartedAt(null);
    setNow(Date.now());
  };

  const leaveScreen = () => {
    if (!startedAt || completed) {
      onExit();
      return;
    }

    Alert.alert('Encerrar corrida?', 'Os alertas que ainda não tocaram serão cancelados.', [
      { text: 'Continuar treinando', style: 'cancel' },
      {
        text: 'Encerrar',
        style: 'destructive',
        onPress: () => {
          cancelRunNotifications().finally(onExit);
        },
      },
    ]);
  };

  const handleMainAction = () => {
    if (completed) {
      cancelRunNotifications().finally(onExit);
    } else if (startedAt) {
      Alert.alert('Encerrar corrida?', 'Os alertas restantes serão cancelados.', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Encerrar', style: 'destructive', onPress: () => void stopRun() },
      ]);
    } else {
      void startRun();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <SessionHeader eyebrow="Corrida" title="6 tiros de 1 minuto" onBack={leaveScreen} />

        <View style={styles.stageCard}>
          <Text style={styles.stageLabel}>{completed ? 'TREINO CONCLUÍDO' : currentStage.title.toUpperCase()}</Text>
          <Text style={styles.countdown}>{formatTime(remainingSeconds)}</Text>
          <Text style={styles.stageDescription}>
            {completed ? 'Bom trabalho!' : stageCopy[currentStage.kind]}
          </Text>
        </View>

        <View style={styles.progressSection}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.progressText}>Etapa {stageIndex + 1} de {intervalRunPlan.length}</Text>
            <Text style={styles.progressText}>{Math.round(progress * 100)}%</Text>
          </View>
        </View>

        <View style={styles.metrics}>
          <Metric value={formatTime(elapsedSeconds)} label="Tempo" />
          <Metric value="—" label="Distância" />
          <Metric value="—" label="Ritmo" />
        </View>

        <View style={styles.watchNote}>
          <MaterialCommunityIcons name="watch-variant" size={23} color={colors.orangeBright} />
          <Text style={styles.watchText}>
            Os avisos continuarão agendados mesmo se a tela for bloqueada.
          </Text>
        </View>

        <View style={styles.spacer} />

        <Pressable
          accessibilityRole="button"
          disabled={starting}
          onPress={handleMainAction}
          style={({ pressed }) => [styles.mainButton, pressed && styles.pressed]}
        >
          <MaterialCommunityIcons
            name={completed ? 'check' : startedAt ? 'stop' : 'play'}
            size={23}
            color={colors.black}
          />
          <Text style={styles.mainButtonText}>
            {starting ? 'Preparando alertas…' : completed ? 'Concluir' : startedAt ? 'Encerrar treino' : 'Iniciar e ativar alertas'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label.toUpperCase()}</Text>
    </View>
  );
}

function formatTime(totalSeconds: number): string {
  const safeValue = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeValue / 60);
  const seconds = safeValue % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    gap: spacing.lg,
    padding: 18,
  },
  stageCard: {
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 28,
    borderRadius: radii.xlarge,
    backgroundColor: colors.orange,
  },
  stageLabel: {
    color: colors.black,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  countdown: {
    color: colors.black,
    fontSize: 62,
    lineHeight: 72,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
    letterSpacing: -2,
  },
  stageDescription: {
    color: 'rgba(7, 7, 7, 0.66)',
    fontSize: 13,
    textAlign: 'center',
  },
  progressSection: {
    gap: 8,
  },
  progressTrack: {
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.line,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: colors.orange,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressText: {
    color: colors.muted,
    fontSize: 11,
    fontVariant: ['tabular-nums'],
  },
  metrics: {
    flexDirection: 'row',
    gap: 8,
  },
  metric: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.medium,
    backgroundColor: colors.surface,
  },
  metricValue: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  metricLabel: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '600',
  },
  watchNote: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 4,
  },
  watchText: {
    flex: 1,
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  spacer: {
    flex: 1,
  },
  mainButton: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    borderRadius: 19,
    backgroundColor: colors.orange,
  },
  mainButtonText: {
    color: colors.black,
    fontSize: 16,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.72,
  },
});

