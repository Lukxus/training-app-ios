import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionTile } from '../components/ActionTile';
import { ScreenHeading } from '../components/ScreenHeading';
import { colors, radii, spacing } from '../theme';

type Props = {
  onStartRun: () => void;
  onStartGym: () => void;
  onOpenAgenda: () => void;
};

export function HomeScreen({ onStartRun, onStartGym, onOpenAgenda }: Props) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeading
        eyebrow="Quarta, 5 de agosto"
        title="Vamos treinar, Luiz"
        trailing={
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>LS</Text>
          </View>
        }
      />

      <View style={styles.actions}>
        <ActionTile
          title="Iniciar corrida"
          subtitle="Tiros e alertas no relógio"
          icon="timer-outline"
          emphasized
          onPress={onStartRun}
        />
        <ActionTile
          title="Iniciar academia"
          subtitle="Séries, cargas e PRs"
          icon="dumbbell"
          onPress={onStartGym}
        />
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Próximo treino</Text>
        <Pressable accessibilityRole="button" onPress={onOpenAgenda}>
          <Text style={styles.link}>Ver agenda</Text>
        </Pressable>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onStartGym}
        style={({ pressed }) => [styles.nextWorkout, pressed && styles.pressed]}
      >
        <View style={styles.timeBox}>
          <Text style={styles.time}>19:00</Text>
        </View>
        <View style={styles.nextCopy}>
          <Text style={styles.nextTitle}>Fitboxing</Text>
          <Text style={styles.nextDetail}>Cardio · 50 min</Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={24} color={colors.muted} />
      </Pressable>

      <View style={styles.tip}>
        <MaterialCommunityIcons name="watch-variant" size={24} color={colors.orangeBright} />
        <View style={styles.tipCopy}>
          <Text style={styles.tipTitle}>Teste o relógio antes de correr</Text>
          <Text style={styles.tipText}>Ative as notificações do Expo Go no Mi Fitness.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    padding: 18,
    paddingBottom: 30,
    gap: spacing.lg,
  },
  avatar: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: colors.orange,
    marginLeft: 12,
  },
  avatarText: {
    color: colors.black,
    fontWeight: '800',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: -10,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '800',
  },
  link: {
    color: colors.orangeBright,
    fontSize: 12,
    fontWeight: '700',
  },
  nextWorkout: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.large,
    backgroundColor: colors.surface,
  },
  pressed: {
    opacity: 0.72,
  },
  timeBox: {
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: radii.small,
    backgroundColor: colors.raised,
  },
  time: {
    color: colors.orangeBright,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  nextCopy: {
    flex: 1,
  },
  nextTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 3,
  },
  nextDetail: {
    color: colors.muted,
    fontSize: 12,
  },
  tip: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 4,
    paddingTop: 4,
  },
  tipCopy: {
    flex: 1,
  },
  tipTitle: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 3,
  },
  tipText: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17,
  },
});

