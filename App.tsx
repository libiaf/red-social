import React, { useState, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import * as Font from 'expo-font';
import Navbar from './components/navbar';
import Routes from './navigation/Routes';

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<number | null>(null);

  useEffect(() => {
    async function loadFonts() {
      await Font.loadAsync({
        Manjari: require('./assets/Manjari-Regular.ttf'),
        ManjariThin: require('./assets/Manjari-Thin.ttf'),
        ManjariBold: require('./assets/Manjari-Bold.ttf'),
      });
      setFontsLoaded(true);
    }
    loadFonts();
  }, []);

  const handleLogin = (authToken: string, id: number) => {
    setToken(authToken);
    setUserId(id);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setToken(null);
    setUserId(null);
    setIsAuthenticated(false);
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <NavigationContainer>
      <View style={styles.container}>
        <Routes 
          isAuthenticated={isAuthenticated}
          token={token}
          userId={userId}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
        {isAuthenticated && <Navbar />}
      </View>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
});