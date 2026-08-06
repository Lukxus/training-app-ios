import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing } from '../theme';
import { ScheduledTraining, TrainingKind } from '../types';

const kindIcons: Record<TrainingKind, keyof typeof MaterialCommunityIcons.glyphMap> = {
  strength: 'dumbbell',
  running: 'run-fast',
  fitboxing: 'boxing-glove',
  mobility: 'meditation',
};

const kindLabels: Record<TrainingKind, string> = {
  strength: 'Academia',
  running: 'Corrida',
  fitboxing: 'Fitboxing',
  mobility: 'Mobilidade',
};

type Props = {
  training: ScheduledTraining;
};

export function TrainingRow({ training }: Props) {
  const detail = training.companion
    ? `${kindLabels[training.kind]} · com ${training.companion}`
    : kindLabels[training.kind];

  return (
    <View style={styles.root}>
      <View style={styles.marker} />
      <MaterialCommunityIcons
        name={kindIcons[training.kind]}
        size={24}
        color={colors.orangeBright}
      />
      <View style={styles.copy}>
        <Text style={styles.title}>{training.title}</Text>
        <Text style={styles.detail}>{detail}</Text>
      </View>
      <Text style={styles.time}>{training.time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 72,
    paddingRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.medium,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  marker: {
    width: 4,
    height: 42,
    backgroundColor: colors.orange,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },
  copy: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 3,
  },
  detail: {
    color: colors.muted,
    fontSize: 12,
  },
  time: {
    color: colors.muted,
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
});

