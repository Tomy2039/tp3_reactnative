import React, { useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './pages/loginScreen.jsx';
import HomeTabs from './components/homeTabs.jsx';
import ScannerScreen from './pages/ScannerScreen.jsx';

const Stack = createNativeStackNavigator();

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      {!loggedIn ? (
        <Stack.Screen name="Login">
          {(props) => (
            <LoginScreen {...props} onLogin={() => setLoggedIn(true)} />
          )}
        </Stack.Screen>
      ) : (
        <>
          <Stack.Screen name="HomeTabs" component={HomeTabs} />

          {/* 🔥 ESTE ES EL IMPORTANTE */}
          <Stack.Screen name="Scanner" component={ScannerScreen} />
        </>
      )}

    </Stack.Navigator>
  );
}
