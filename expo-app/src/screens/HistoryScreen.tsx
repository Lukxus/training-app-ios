import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenHeading } from '../components/ScreenHeading';
import { chestExercises } from '../data/trainingData';
import { loadPersonalRecords } from '../services/storage';
import { colors, radii, spacing } from '../theme';
import { PersonalRecords } from '../types';

export function HistoryScreen() {
  const [records, setRecords] = useState<PersonalRecords>({});

  useEffect(() => {
    loadPersonalRecords().then(setRecords).catch(() => setRecords({}));
  }, []);

  const recordEntries = chestExercises.filter((exercise) => records[exercise.id]);

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <ScreenHeading eyebrow="Evolução" title="Histórico" />

      {recordEntries.length === 0 ? (
        <View style={styles.empty}>
          <MaterialCommunityIcons name="chart-line" size={38} color={colors.orange} />
          <Text style={styles.emptyTitle}>Treinos e recordes</Text>
          <Text style={styles.emptyText}>Seus PRs aparecerão aqui após concluir séries na academia.</Text>
        </View>
      ) : (
        <View style={styles.records}>
          <Text style={styles.sectionTitle}>Recordes pessoais</Text>
          {recordEntries.map((exercise) => (
            <View key={exercise.id} style={styles.recordRow}>
              <View>
                <Text style={styles.recordName}>{exercise.name}</Text>
                <Text style={styles.recordLabel}>Melhor carga registrada</Text>
              </View>
              <Text style={styles.recordValue}>{records[exercise.id]} kg</Text>
            </View>
          ))}
        </View>
      )}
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
  empty: {
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 52,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.large,
    backgroundColor: colors.surface,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '800',
    marginTop: 14,
    marginBottom: 7,
  },
  emptyText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
  },
  records: {
    gap: 10,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '800',
  },
  recordRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.medium,
    backgroundColor: colors.surface,
  },
  recordName: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 3,
  },
  recordLabel: {
    color: colors.muted,
    fontSize: 11,
  },
  recordValue: {
    color: colors.orangeBright,
    fontSize: 18,
    fontWeight: '800',
  },
});

