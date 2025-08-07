import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Button } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getExercises } from "../api/api";
import { Ionicons } from '@expo/vector-icons';

const ExerciseScreen = () => {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const data = await getExercises();
        setExercises(data);
      } catch (error) {
        console.error("Error fetching exercises:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExercises();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#ff4d4d" />;
  }

  return (
    <View style={styles.container}>
      <Ionicons
          onPress={() => navigation.goBack()}
          style={{ position: 'absolute', top: 30, left: 20, backgroundColor: "white", borderRadius: 8, padding: 3 }}
          name="arrow-back-outline"
          size={24}
          color="black"
        />
      <Text style={styles.header}>Lista de Ejercicios</Text>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            
            <Text style={styles.description}>
              Descripción: {item.description || "Sin descripción disponible"}
            </Text>
            <Text style={styles.muscles}>
              Músculos principales:{" "}
              {item.muscles.length > 0 ? item.muscles.join(", ") : "No especificado"}
            </Text>
            <Text style={styles.muscles}>
              Músculos secundarios:{" "}
              {item.muscles_secondary.length > 0
                ? item.muscles_secondary.join(", ")
                : "No especificado"}
            </Text>
            
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  card: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  
  description: {
    fontSize: 14,
    color: "#444",
    marginTop: 8,
  },
  muscles: {
    fontSize: 14,
    color: "#333",
    marginTop: 8,
  },
});

export default ExerciseScreen;
