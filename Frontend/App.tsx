import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';

import {
  useFonts,
  Syne_600SemiBold,
  Syne_700Bold,
} from '@expo-google-fonts/syne';

import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';

import {
  IBMPlexMono_400Regular,
  IBMPlexMono_500Medium,
} from '@expo-google-fonts/ibm-plex-mono';

import RootNavigator from '@/navigation/RootNavigator';
import { colors } from '@/theme';

import {
  initializeHealthConnect,
  requestHealthConnectPermissions,
  getHealthConnectPermissions,
  getRecentSteps,
  getRecentDistance,
  getRecentExercises,
} from '@/api/healthConnect';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Syne_600SemiBold,
    Syne_700Bold,
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
    IBMPlexMono_400Regular,
    IBMPlexMono_500Medium,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  useEffect(() => {
    const setupHealthConnect = async () => {
      try {
        await initializeHealthConnect();

        const permissions =
          await requestHealthConnectPermissions();

        const steps = await getRecentSteps();

        console.log('LAST 7 DAYS STEPS:', steps);
        const exercises = await getRecentExercises();

        console.log('LAST 7 DAYS EXERCISES:', exercises);
        console.log(
          'Requested permissions:',
          permissions,
        );

        const distance = await getRecentDistance();

      console.log('LAST 7 DAYS DISTANCE:', distance);
        const granted =
          await getHealthConnectPermissions();

        console.log(
          'Currently granted permissions:',
          granted,
        );
      } catch (error) {
        console.error(
          'Health Connect setup failed:',
          error,
        );
      }
    };

    setupHealthConnect();
  }, []);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.flex}>
      <View style={styles.flex}>
        <StatusBar style="light" />
        <RootNavigator />
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});