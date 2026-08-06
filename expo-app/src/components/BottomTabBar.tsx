import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii } from '../theme';
import { AppTab } from '../types';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

const tabs: Array<{ id: AppTab; label: string; icon: IconName }> = [
  { id: 'home', label: 'Início', icon: 'home-variant' },
  { id: 'agenda', label: 'Agenda', icon: 'calendar-blank' },
  { id: 'history', label: 'Histórico', icon: 'chart-bar' },
  { id: 'profile', label: 'Perfil', icon: 'account' },
];

type Props = {
  selected: AppTab;
  onSelect: (tab: AppTab) => void;
};

export function BottomTabBar({ selected, onSelect }: Props) {
  return (
    <View style={styles.root} accessibilityRole="tablist">
      {tabs.map((tab) => {
        const active = selected === tab.id;
        return (
          <Pressable
            key={tab.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onSelect(tab.id)}
            style={({ pressed }) => [styles.tab, active && styles.activeTab, pressed && styles.pressed]}
          >
            <MaterialCommunityIcons
              name={tab.icon}
              size={21}
              color={active ? colors.black : colors.muted}
            />
            <Text style={[styles.label, active && styles.activeLabel]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    gap: 5,
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 8,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.surface,
  },
  tab: {
    flex: 1,
    minHeight: 55,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRadius: radii.medium,
  },
  activeTab: {
    backgroundColor: colors.orange,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '600',
  },
  activeLabel: {
    color: colors.black,
  },
});

