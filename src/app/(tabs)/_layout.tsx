import { Tabs } from 'expo-router/js-tabs';

import { TabBar } from '@/ui/TabBar';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={() => <TabBar />}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="tour" />
      <Tabs.Screen name="ban-do" />
      <Tabs.Screen name="ban-be" />
      <Tabs.Screen name="toi" />
    </Tabs>
  );
}
