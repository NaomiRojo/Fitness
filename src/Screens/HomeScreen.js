import React, { useContext, useEffect } from 'react';
import { 
  Text, 
  View, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions 
} from 'react-native';
import Icon from "react-native-vector-icons/Ionicons";
import FitnessCards from '../components/FitnessCards';
import { FitnessItems } from '../contexts/FitnesContext';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { caloriesBurned, dailyCalorieGoal, currentWorkout } = useContext(FitnessItems);

  useEffect(() => {
    console.log('Calorías quemadas:', caloriesBurned);
    console.log('Meta diaria de calorías:', dailyCalorieGoal);
    console.log('Entrenamiento actual:', currentWorkout);

    // Configuración de botones en la barra de navegación
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => navigation.navigate("Profile")}
        >
          <Icon name="person-circle-outline" size={30} color="#FFFFFF" />
        </TouchableOpacity>
      ),
      headerTitle: "Inicio",
    });
  }, [navigation, caloriesBurned, dailyCalorieGoal, currentWorkout]);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{ marginTop: 20 }}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Resumen de Actividad</Text>

        <View style={styles.row}>
          <View style={styles.shadowCards}>
            <Text style={styles.cardText}>{caloriesBurned.toFixed(2)}</Text>
            <Text style={styles.cardSubText}>Kcal</Text>
          </View>

          <View style={styles.shadowCards}>
            <Text style={styles.cardText}>{currentWorkout ? currentWorkout.name : 'N/A'}</Text>
            <Text style={styles.cardSubText}>Entrenamiento Actual</Text>
          </View>

          <View style={styles.shadowCards}>
            <Text style={styles.cardText}>{dailyCalorieGoal}</Text>
            <Text style={styles.cardSubText}>Meta Diaria</Text>
          </View>
        </View>
      </View>

      <FitnessCards />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Exercises')}
      >
        <Text style={styles.buttonText}>Ver Información de Ejercicios</Text>
      </TouchableOpacity>

      {/* Botón para navegar a las recomendaciones de dieta */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('DietRecommendations')}
      >
        <Text style={styles.buttonText}>Recomendaciones de Dieta</Text>
      </TouchableOpacity>

      {/* Botón para navegar al perfil */}
      <TouchableOpacity
        style={styles.profileButtonContainer}
        onPress={() => navigation.navigate('Profile')}
      >
        <Text style={styles.profileButtonText}>Ir al Perfil</Text>
      </TouchableOpacity>

    </ScrollView>
  );
};

export default HomeScreen;

const colors = {
  primary: '#E63946',
  secondary: '#F1FAEE',
  textPrimary: '#FFFFFF',
  textSecondary: '#AAAAAA',
  inputBackground: 'rgba(0, 0, 0, 0.6)',
  overlayBackground: 'rgba(0, 0, 0, 0.8)',
  buttonHover: '#F1FAEE',
};

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: colors.overlayBackground,
    padding: 20,
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: width * 0.08,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 20,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  shadowCards: {
    backgroundColor: colors.inputBackground,
    width: '30%',
    height: 80,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  cardText: {
    fontWeight: 'bold',
    fontSize: width * 0.05,
    color: colors.textPrimary,
  },
  cardSubText: {
    fontSize: width * 0.04,
    color: colors.textSecondary,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    marginHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: colors.textPrimary,
    fontWeight: 'bold',
    fontSize: width * 0.045,
  },
  profileButton: {
    marginLeft: 15,
    padding: 5,
  },

  profileButtonContainer: {
    backgroundColor: colors.secondary,
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    borderWidth: 2,
    borderColor: colors.primary,
    marginHorizontal: 20,
  },
  profileButtonText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: width * 0.045,
  },
  profileButtonContainerHover: {
    backgroundColor: colors.buttonHover,
  },
});

