import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext } from '../contexts/AuthContext';  
import LoginScreen from '../Screens/LoginScreen';
import RegisterScreen from '../Screens/RegisterScreen';
import HomeScreen from '../Screens/HomeScreen';
import WorkoutScreen from '../Screens/WorkoutScreen';
import FitScreen from '../Screens/FitScreen';
import RestScreen from '../Screens/RestScreen';
import ExerciseScreen from '../Screens/ExerciseScreen';
import DietControlScreen from '../Screens/DietControlScreen';
import DietRecommendations from '../Screens/DietRecommendations';
import RecipeDetails from '../Screens/RecipeDetails';
import ProfileScreen from '../Screens/ProfileScreen';  

const Stack = createNativeStackNavigator();

const AuthStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Login"
      component={LoginScreen}
      options={{ title: 'Iniciar Sesión', headerShown: false }}
    />
    <Stack.Screen
      name="Register"
      component={RegisterScreen}
      options={{ title: 'Crear Cuenta' }}
    />
  </Stack.Navigator>
);

const MainStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Home"
      component={HomeScreen}
      options={{ title: 'Inicio', headerShown: false }}
    />
    <Stack.Screen
      name="Workout"
      component={WorkoutScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="Fit"
      component={FitScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="Rest"
      component={RestScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="Exercises"
      component={ExerciseScreen}
      options={{ title: 'Ejercicios', headerShown: true }}
    />
    <Stack.Screen
      name="DietControl"
      component={DietControlScreen}
      options={{ title: 'Control de Dieta', headerShown: true }}
    />
    <Stack.Screen
      name="DietRecommendations"
      component={DietRecommendations}
      options={{ title: 'Recomendaciones de Dieta', headerShown: true }}
    />
    <Stack.Screen
      name="RecipeDetails"
      component={RecipeDetails}
      options={{ title: 'Detalles de la Receta', headerShown: true }}
    />
    <Stack.Screen
      name="Profile"
      component={ProfileScreen}
      options={{ title: 'Mi Perfil', headerShown: true }}
    />
  </Stack.Navigator>
);

const AppNavigator = () => {
  const { user } = useContext(AuthContext);  

  return (
    <NavigationContainer>
      {user ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default AppNavigator;
