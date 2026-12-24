import {
  BeVietnamPro_400Regular, BeVietnamPro_500Medium, BeVietnamPro_600SemiBold, BeVietnamPro_700Bold, BeVietnamPro_800ExtraBold,
} from '@expo-google-fonts/be-vietnam-pro';
import { BigShouldersDisplay_800ExtraBold } from '@expo-google-fonts/big-shoulders-display';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { loadApp, useApp } from '@/store/app';
import { Toast } from '@/ui/Toast';

SplashScreen.preventAutoHideAsync();

export const unstable_settings = { initialRouteName: '(tabs)' };

export default function RootLayout() {
  const ready = useApp((s) => s.ready);
  const [fonts, fontError] = useFonts({
    BeVietnamPro_400Regular, BeVietnamPro_500Medium, BeVietnamPro_600SemiBold, BeVietnamPro_700Bold, BeVietnamPro_800ExtraBold,
    BigShouldersDisplay_800ExtraBold,
  });
  const done = ready && (fonts || !!fontError);
  useEffect(() => { loadApp(); }, []);
  useEffect(() => { if (done) SplashScreen.hide(); }, [done]);
  if (!done) return null;
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#fff' } }} />
      <Toast />
    </SafeAreaProvider>
  );
}
