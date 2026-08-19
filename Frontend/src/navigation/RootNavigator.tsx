import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '@/screens/HomeScreen';
import CalendarScreen from '@/screens/CalendarScreen';
import AICoachScreen from '@/screens/AICoachScreen';
import AnalyticsScreen from '@/screens/AnalyticsScreen';
import { colors, fonts } from '@/theme';

export type TabParamList = {
  Home: undefined;
  Calendar: undefined;
  Coach: undefined;
  Analytics: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bg,
    card: colors.bgElevated,
    border: colors.border,
    primary: colors.glow,
    text: colors.textPrimary,
  },
};

const icons: Record<keyof TabParamList, string> = {
  Home: '◐',
  Calendar: '▦',
  Coach: '✦',
  Analytics: '◔',
};

function TabIcon({ route, focused }: { route: keyof TabParamList; focused: boolean }) {
  return (
    <View style={styles.iconWrap}>
      <Text style={[styles.icon, focused && styles.iconActive]}>{icons[route]}</Text>
      {focused && <View style={styles.activeDot} />}
    </View>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.glow,
          tabBarInactiveTintColor: colors.textTertiary,
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabLabel,
          tabBarIcon: ({ focused }) => <TabIcon route={route.name as keyof TabParamList} focused={focused} />,
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Calendar" component={CalendarScreen} />
        <Tab.Screen name="Coach" component={AICoachScreen} options={{ title: 'AI Coach' }} />
        <Tab.Screen name="Analytics" component={AnalyticsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.bgElevated,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    height: 84,
    paddingTop: 8,
    paddingBottom: 22,
  },
  tabLabel: { fontFamily: fonts.bodyMedium, fontSize: 11 },
  iconWrap: { alignItems: 'center', justifyContent: 'center', height: 22 },
  icon: { fontSize: 18, color: colors.textTertiary },
  iconActive: { color: colors.glow },
  activeDot: { position: 'absolute', bottom: -8, width: 4, height: 4, borderRadius: 2, backgroundColor: colors.glow },
});
