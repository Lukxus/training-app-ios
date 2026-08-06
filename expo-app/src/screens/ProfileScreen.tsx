import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenHeading } from '../components/ScreenHeading';
import { scheduleNotificationTest } from '../services/notifications';
import { colors, radii, spacing } from '../theme';

export function ProfileScreen() {
  const [testing, setTesting] = useState(false);

  const testWatch = async () => {
    setTesting(true);
    try {
      await scheduleNotificationTest();
      Alert.alert('Teste agendado', 'O alerta será enviado em 5 segundos. Bloqueie o iPhone e observe o relógio.');
    } catch (error) {
      Alert.alert('Não foi possível testar', error instanceof Error ? error.message : 'Tente novamente.');
    } finally {
      setTesting(false);
    }
  };

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <ScreenHeading eyebrow="Configurações" title="Perfil e integrações" />

      <Pressable
        accessibilityRole="button"
        disabled={testing}
        onPress={testWatch}
        style={({ pressed }) => [styles.integration, pressed && styles.pressed]}
      >
        <View style={styles.iconBox}>
          <MaterialCommunityIcons name="watch-variant" size={25} color={colors.black} />
        </View>
        <View style={styles.copy}>
          <Text style={styles.title}>Testar relógio Xiaomi</Text>
          <Text style={styles.subtitle}>{testing ? 'Agendando…' : 'Alerta em 5 segundos'}</Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={23} color={colors.muted} />
      </Pressable>

      <View style={styles.notice}>
        <MaterialCommunityIcons name="information-outline" size={24} color={colors.orangeBright} />
        <Text style={styles.noticeText}>
          No Mi Fitness, permita notificações do Expo Go. Nesta versão gratuita, os alertas aparecerão com o nome do Expo Go.
        </Text>
      </View>

      <View style={styles.limitCard}>
        <Text style={styles.limitTitle}>Versão Expo Go</Text>
        <Text style={styles.limitText}>Calendário, academia, PRs e alertas locais estão ativos.</Text>
        <Text style={styles.limitText}>HealthKit e GPS em segundo plano exigirão uma versão nativa futura.</Text>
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
  integration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 15,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.large,
    backgroundColor: colors.surface,
  },
  pressed: {
    opacity: 0.72,
  },
  iconBox: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: colors.orange,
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
  subtitle: {
    color: colors.muted,
    fontSize: 12,
  },
  notice: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 4,
  },
  noticeText: {
    flex: 1,
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  limitCard: {
    gap: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.large,
    backgroundColor: colors.surface,
  },
  limitTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  limitText: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
  },
});
