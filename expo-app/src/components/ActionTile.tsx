import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing } from '../theme';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

type Props = {
  title: string;
  subtitle: string;
  icon: IconName;
  emphasized?: boolean;
  onPress: () => void;
};

export function ActionTile({ title, subtitle, icon, emphasized = false, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.root,
        emphasized ? styles.emphasized : styles.secondary,
        pressed && styles.pressed,
      ]}
    >
      <MaterialCommunityIcons
        name={icon}
        size={30}
        color={emphasized ? colors.black : colors.text}
      />
      <View>
        <Text style={[styles.title, emphasized && styles.darkText]}>{title}</Text>
        <Text style={[styles.subtitle, emphasized && styles.darkSubtitle]}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    minHeight: 150,
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: radii.large,
    borderWidth: 1,
  },
  emphasized: {
    backgroundColor: colors.orange,
    borderColor: colors.orange,
  },
  secondary: {
    backgroundColor: colors.raised,
    borderColor: colors.line,
  },
  pressed: {
    opacity: 0.76,
    transform: [{ scale: 0.985 }],
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17,
  },
  darkText: {
    color: colors.black,
  },
  darkSubtitle: {
    color: 'rgba(7, 7, 7, 0.62)',
  },
});

