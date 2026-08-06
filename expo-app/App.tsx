import { useState } from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { BottomTabBar } from './src/components/BottomTabBar';
import { AgendaScreen } from './src/screens/AgendaScreen';
import { GymScreen } from './src/screens/GymScreen';
import { HistoryScreen } from './src/screens/HistoryScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { RunScreen } from './src/screens/RunScreen';
import { colors } from './src/theme';
import { AppRoute, AppTab } from './src/types';

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [lastTab, setLastTab] = useState<AppTab>('home');

  const selectTab = (tab: AppTab) => {
    setLastTab(tab);
    setRoute(tab);
  };

  if (route === 'run') {
    return (
      <>
        <StatusBar style="light" />
        <RunScreen onExit={() => setRoute(lastTab)} />
      </>
    );
  }

  if (route === 'gym') {
    return (
      <>
        <StatusBar style="light" />
        <GymScreen onExit={() => setRoute(lastTab)} />
      </>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.screen}>
        {route === 'home' && (
          <HomeScreen
            onStartRun={() => setRoute('run')}
            onStartGym={() => setRoute('gym')}
            onOpenAgenda={() => selectTab('agenda')}
          />
        )}
        {route === 'agenda' && <AgendaScreen />}
        {route === 'history' && <HistoryScreen />}
        {route === 'profile' && <ProfileScreen />}
      </View>
      <BottomTabBar selected={route} onSelect={selectTab} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
