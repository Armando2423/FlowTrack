import { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';
import { useFonts } from 'expo-font';
import * as SystemUI from 'expo-system-ui';
import * as NavigationBar from 'expo-navigation-bar';
import { COLORS } from './src/Themes/Theme';

import SplashScreen from './src/splashScreen/SplashScreen';
import Login from './src/login/Login';
import { StatusBar } from 'expo-status-bar';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './src/main_navigation/Navigation';

import { NavigationContainer } from '@react-navigation/native';

export default function App() {
  const Stack = createNativeStackNavigator<RootStackParamList>();

  const [fontsLoaded] = useFonts({
    'Italiana-Regular': require('./assets/fonts/Italiana-Regular.ttf'),
    'LeagueSpartan-Black': require('./assets/fonts/LeagueSpartan-Black.ttf'),
    'LeagueSpartan-Bold': require('./assets/fonts/LeagueSpartan-Bold.ttf'),
    'LeagueSpartan-ExtraBold': require('./assets/fonts/LeagueSpartan-ExtraBold.ttf'),
    'LeagueSpartan-ExtraLight': require('./assets/fonts/LeagueSpartan-ExtraLight.ttf'),
    'LeagueSpartan-Light': require('./assets/fonts/LeagueSpartan-Light.ttf'),
    'LeagueSpartan-Medium': require('./assets/fonts/LeagueSpartan-Medium.ttf'),
    'LeagueSpartan-Regular': require('./assets/fonts/LeagueSpartan-Regular.ttf'),
    'LeagueSpartan-SemiBold': require('./assets/fonts/LeagueSpartan-SemiBold.ttf'),
    'LeagueSpartan-Thin': require('./assets/fonts/LeagueSpartan-Thin.ttf'),
  });

  const [showPlash, setShowPlash] = useState(true);

  useEffect(() => {
    if (Platform.OS === 'android') {
      NavigationBar.setBackgroundColorAsync(COLORS.night);
      NavigationBar.setButtonStyleAsync('light');
    }
    SystemUI.setBackgroundColorAsync(COLORS.night);
  }, []);

  if (!fontsLoaded) {
    return <View />; // aquí podrías poner un Loader
  }

  const timer = setTimeout(() => {
    setShowPlash(false);
    return () => clearTimeout(timer); // CLEAR
  }, 3500);


  return (
    <>
      <StatusBar style="dark" backgroundColor={COLORS.snow} />
      {showPlash ? <SplashScreen /> :
        <NavigationContainer >
          <Stack.Navigator screenOptions={{
            animation: 'simple_push',
            animationDuration: 200,
            animationMatchesGesture: true,
            headerShown: false,
          }}>
            <Stack.Screen name="Login" component={Login} />
          </Stack.Navigator>
        </NavigationContainer>
      }
    </>
  )
}
