import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ConfigScreen from '../screens/ConfigScreen';
import GameScreen from '../screens/GameScreen';
import ResultScreen from '../screens/ResultScreen';
import HistoryScreen from '../screens/HistoryScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTintColor: '#DC2626',
        headerTitleStyle: { fontWeight: '700', color: '#111827' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Config" component={ConfigScreen} options={{ title: 'Nueva partida' }} />
      <Stack.Screen name="Game" component={GameScreen} options={{ title: '', headerBackVisible: false }} />
      <Stack.Screen name="Result" component={ResultScreen} options={{ title: 'Resultados', headerBackVisible: false }} />
      <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'Historial' }} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
