import { useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useContext } from 'react';
import { FitnessItems } from '../contexts/FitnesContext';

const FitScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const [index, setIndex] = useState(0);
  const exercise = route.params.exercises;
  const current = exercise?.[index] || {}; 
  const {
    completed,
    setCompleted,
    calories,
    setCalories,
    minutes,
    setMinutes,
    workout,
    setWorkout,
  } = useContext(FitnessItems);

  const handleCompleteExercise = () => {
    setCompleted([...completed, current?.name]);
    setWorkout(workout + 1);
    setMinutes(minutes + 2.5);
    setCalories(calories + 6.3);
  };

  return (
    <SafeAreaView>
      <Image style={{ width: "100%", height: 400 }} source={{ uri: current?.image }} />

      {/* Número de repeticiones */}
      <Text style={{ marginLeft: "auto", marginRight: "auto", fontSize: 45, fontWeight: "bold", marginTop: 10 }}>
        x{current?.sets}
      </Text>

      {index + 1 >= exercise?.length ? (
        <TouchableOpacity
          onPress={() => {
            handleCompleteExercise();
            navigation.navigate("Home");
          }}
          style={{
            backgroundColor: "#198f51",
            marginLeft: "auto",
            marginRight: "auto",
            marginTop: 50,
            borderRadius: 30,
            padding: 10,
            width: "90%",
          }}
        >
          <Text
            style={{
              color: "white",
              fontWeight: "bold",
              fontSize: 20,
              textAlign: "center",
            }}
          >
            <Ionicons name="checkmark-circle" size={24} color="white" /> Terminado
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={() => {
            handleCompleteExercise();
            navigation.navigate("Rest");
            setTimeout(() => setIndex(index + 1), 2000);
          }}
          style={{
            backgroundColor: "#198f51",
            marginLeft: "auto",
            marginRight: "auto",
            marginTop: 50,
            borderRadius: 30,
            padding: 10,
            width: "90%",
          }}
        >
          <Text
            style={{
              color: "white",
              fontWeight: "bold",
              fontSize: 20,
              textAlign: "center",
            }}
          >
            <Ionicons name="checkmark-circle" size={24} color="white" /> Terminado
          </Text>
        </TouchableOpacity>
      )}

     
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 25 }}>
        <TouchableOpacity
          disabled={index === 0}
          onPress={() => {
            navigation.navigate("Rest");
            setTimeout(() => setIndex(index - 1), 2000);
          }}
          style={{
            borderRadius: 30,
            padding: 10,
            width: "42%",
            backgroundColor: index === 0 ? "#e0e0e0" : "white",
          }}
        >
          <Text
            style={{
              color: index === 0 ? "#b0b0b0" : "#6d6868",
              fontWeight: "bold",
              fontSize: 18,
              textAlign: "center",
            }}
          >
            <Ionicons name="play-skip-back" size={22} color={index === 0 ? "#b0b0b0" : "#6d6868"} /> Anterior
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Rest");
            setTimeout(() => setIndex(index + 1), 2000);
          }}
          style={{
            borderRadius: 30,
            padding: 10,
            width: "42%",
            backgroundColor: "white",
          }}
        >
          <Text
            style={{
              color: "#3f3d3d",
              fontWeight: "bold",
              fontSize: 18,
              textAlign: "center",
            }}
          >
            <Ionicons name="play-skip-forward" size={22} color="#3f3d3d" /> Siguiente
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default FitScreen;
