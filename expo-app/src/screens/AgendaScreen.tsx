import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenHeading } from '../components/ScreenHeading';
import { TrainingRow } from '../components/TrainingRow';
import { weekSchedule } from '../data/trainingData';
import { colors, radii, spacing } from '../theme';

const days = [
  { weekday: 2, label: 'Seg', fullLabel: 'Segunda-feira', date: 3 },
  { weekday: 3, label: 'Ter', fullLabel: 'Terça-feira', date: 4 },
  { weekday: 4, label: 'Qua', fullLabel: 'Quarta-feira', date: 5 },
  { weekday: 5, label: 'Qui', fullLabel: 'Quinta-feira', date: 6 },
  { weekday: 6, label: 'Sex', fullLabel: 'Sexta-feira', date: 7 },
  { weekday: 7, label: 'Sáb', fullLabel: 'Sábado', date: 8 },
  { weekday: 1, label: 'Dom', fullLabel: 'Domingo', date: 9 },
];

export function AgendaScreen() {
  const [selectedWeekday, setSelectedWeekday] = useState(4);
  const selectedDay = days.find((day) => day.weekday === selectedWeekday) ?? days[2];
  const selectedTrainings = weekSchedule.filter((training) => training.weekday === selectedWeekday);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeading eyebrow="Semana padrão" title="Sua agenda" />

      <View style={styles.dayPicker}>
        {days.map((day) => {
          const selected = day.weekday === selectedWeekday;
          return (
            <Pressable
              key={day.weekday}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setSelectedWeekday(day.weekday)}
              style={[styles.day, selected && styles.selectedDay]}
            >
              <Text style={[styles.dayLabel, selected && styles.selectedText]}>{day.label}</Text>
              <Text style={[styles.dayDate, selected && styles.selectedText]}>{day.date}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{selectedDay.fullLabel}</Text>
        {selectedTrainings.length > 0 ? (
          selectedTrainings.map((training) => <TrainingRow key={training.id} training={training} />)
        ) : (
          <View style={styles.restDay}>
            <MaterialCommunityIcons name="weather-night" size={24} color={colors.orangeBright} />
            <Text style={styles.restText}>Dia livre ou recuperação</Text>
          </View>
        )}
      </View>

      <View style={styles.weekCard}>
        <Text style={styles.sectionTitle}>Visão da semana</Text>
        {weekSchedule.map((training) => (
          <View key={training.id} style={styles.weekRow}>
            <Text style={styles.weekday}>{training.weekdayLabel}</Text>
            <View style={styles.weekCopy}>
              <Text style={styles.weekTitle}>{training.title}</Text>
              <Text style={styles.weekDetail}>
                {training.companion ? `Com ${training.companion}` : training.kind === 'strength' ? 'Academia' : 'Aula'}
              </Text>
            </View>
            <Text style={styles.weekTime}>{training.time}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: {
    padding: 18,
    paddingBottom: 30,
    gap: spacing.lg,
  },
  dayPicker: {
    flexDirection: 'row',
    gap: 4,
  },
  day: {
    flex: 1,
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderRadius: radii.medium,
  },
  selectedDay: {
    backgroundColor: colors.orange,
  },
  dayLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '600',
  },
  dayDate: {
    color: colors.muted,
    fontSize: 15,
    fontWeight: '800',
  },
  selectedText: {
    color: colors.black,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '800',
  },
  restDay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.medium,
    backgroundColor: colors.surface,
  },
  restText: {
    color: colors.muted,
    fontSize: 14,
  },
  weekCard: {
    gap: 2,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.large,
    backgroundColor: colors.surface,
  },
  weekRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 9,
  },
  weekday: {
    width: 28,
    color: colors.orangeBright,
    fontSize: 12,
    fontWeight: '700',
  },
  weekCopy: {
    flex: 1,
  },
  weekTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  weekDetail: {
    color: colors.muted,
    fontSize: 11,
  },
  weekTime: {
    color: colors.muted,
    fontSize: 11,
    fontVariant: ['tabular-nums'],
  },
});
