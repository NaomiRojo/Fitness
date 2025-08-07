import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import axios from 'axios';

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

const DietRecommendations = ({ navigation }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("Chicken");

  useEffect(() => {
    fetchRecipes();
  }, [category]);

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${BASE_URL}/filter.php`, {
        params: { c: category },
      });
      setRecipes(response.data.meals || []);
      setLoading(false);
    } catch (error) {
      console.error("Error al obtener recetas:", error);
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <Text style={styles.loadingText}>Cargando recomendaciones...</Text>
      ) : (
        <View>
          <Text style={styles.title}>Recomendaciones de Dieta</Text>
          <View style={styles.filterContainer}>
            <TouchableOpacity onPress={() => setCategory('Chicken')} style={styles.filterButton}>
              <Text style={styles.filterButtonText}>Pollo</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setCategory('Beef')} style={styles.filterButton}>
              <Text style={styles.filterButtonText}>Carne de Res</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setCategory('Vegan')} style={styles.filterButton}>
              <Text style={styles.filterButtonText}>Vegano</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={recipes}
            keyExtractor={(item) => item.idMeal}
            renderItem={({ item }) => (
              <View style={styles.recipeCard}>
                <Image source={{ uri: item.strMealThumb }} style={styles.image} />
                <Text style={styles.recipeName}>{item.strMeal}</Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('RecipeDetails', { id: item.idMeal })}
                  style={styles.recipeButton}
                >
                  <Text style={styles.recipeButtonText}>Ver receta</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 20,
    textAlign: 'center',
  },
  loadingText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#000',
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 20,
  },
  filterButton: {
    backgroundColor: '#e60000',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
  },
  filterButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  recipeCard: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    marginBottom: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e60000',
  },
  recipeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },
  recipeButton: {
    backgroundColor: '#e60000',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  recipeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default DietRecommendations;
