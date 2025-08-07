import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import axios from 'axios';

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

const RecipeDetails = ({ route }) => {
  const { id } = route.params;
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRecipeDetails();
  }, []);

  const fetchRecipeDetails = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${BASE_URL}/lookup.php`, {
        params: { i: id },
      });
      setRecipe(response.data.meals[0]);
      setLoading(false);
    } catch (error) {
      console.error("Error al obtener detalles de la receta:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Cargando detalles...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {recipe && (
        <>
          <Image source={{ uri: recipe.strMealThumb }} style={styles.image} />
          <Text style={styles.title}>{recipe.strMeal}</Text>
          <Text style={styles.category}>Categoría: {recipe.strCategory}</Text>
          <Text style={styles.instructions}>{recipe.strInstructions}</Text>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#000',
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 8,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
    textAlign: 'center',
  },
  category: {
    fontSize: 18,
    fontStyle: 'italic',
    marginBottom: 20,
    textAlign: 'center',
    color: '#555',
  },
  instructions: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
});

export default RecipeDetails;
