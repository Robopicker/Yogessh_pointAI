/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useState, useEffect} from 'react';
import {StatusBar, useColorScheme, ActivityIndicator, View} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SplashScreen from './src/screens/SplashScreen';
import IntroScreen from './src/screens/IntroScreen';
import FaceAttributedScreen from './src/screens/FaceAttributedScreen';
import UploadStatusScreen from './src/screens/UploadStatusScreen';
import BottomTabNavigator from './src/navigation/BottomTabNavigator';

export type RootStackParamList = {
  Splash: undefined;
  Intro: undefined;
  FaceAttributed: undefined;
  UploadStatus: undefined;
  MainTabs: undefined;
};

export const USER_ONBOARDED_KEY = 'user_onboarded';

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [showSplash, setShowSplash] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isOnboarded, setIsOnboarded] = useState(false);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const value = await AsyncStorage.getItem(USER_ONBOARDED_KEY);
      setIsOnboarded(value === 'true');
    } catch (error) {
      console.error('Error checking onboarding status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (showSplash) {
    return (
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <SplashScreen onFinish={() => setShowSplash(false)} />
      </SafeAreaProvider>
    );
  }

  if (isLoading) {
    return (
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ffffff'}}>
          <ActivityIndicator size="large" color="#000000" />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={isOnboarded ? 'MainTabs' : 'Intro'}
          screenOptions={{
            headerStyle: {
              backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
            },
            headerTintColor: isDarkMode ? '#ffffff' : '#000000',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            contentStyle: {
              backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
            },
          }}>
          <Stack.Screen
            name="Intro"
            component={IntroScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="FaceAttributed"
            component={FaceAttributedScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="UploadStatus"
            component={UploadStatusScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="MainTabs"
            component={BottomTabNavigator}
            options={{headerShown: false}}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
