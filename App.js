// App.js
import React from 'react';
import { FitnessContext } from './src/contexts/FitnesContext';
import AuthProvider from './src/contexts/AuthContext';
import AppNavigator from './src/navigation/AppNavigator'; 

export default function App() {
  return (
    <AuthProvider>
      <FitnessContext>
        <AppNavigator />
      </FitnessContext>
    </AuthProvider>
  );
}
