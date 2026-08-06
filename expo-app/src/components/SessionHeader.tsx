import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii } from '../theme';

type Props = {
  eyebrow: string;
  title: string;
  onBack: () => void;
};

export function SessionHeader({ eyebrow, title, onBack }: Props) {
  return (
    <View style={styles.root}>
      <Pressable accessibilityRole="button" accessibilityLabel="Voltar" onPress={onBack} style={styles.iconButton}>
        <MaterialCommunityIcons name="chevron-left" size={26} color={colors.text} />
      </Pressable>
      <View style={styles.copy}>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        <Text numberOfLines={1} style={styles.title}>{title}</Text>
      </View>
      <View style={styles.placeholder} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.large,
    backgroundColor: colors.raised,
  },
  copy: {
    flex: 1,
    alignItems: 'center',
  },
  eyebrow: {
    color: colors.orangeBright,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  placeholder: {
    width: 42,
  },
});
