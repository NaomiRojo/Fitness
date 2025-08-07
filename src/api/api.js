import axios from "axios";

const BASE_URL = "https://wger.de/api/v2";

export const getExercises = async () => {
  try {
    const exerciseResponse = await axios.get(`${BASE_URL}/exercise/`, {
      params: { language: 4 },
    });

    const exercises = exerciseResponse.data.results;

    const muscleResponse = await axios.get(`${BASE_URL}/muscle/`);
    const muscles = muscleResponse.data.results;

    const muscleMap = muscles.reduce((map, muscle) => {
      map[muscle.id] = muscle.name_es || muscle.name;
      return map;
    }, {});

    const enrichedExercises = exercises.map((exercise) => ({
      ...exercise,
      muscles: exercise.muscles.map((id) => muscleMap[id] || "Desconocido"),
      muscles_secondary: exercise.muscles_secondary.map((id) => muscleMap[id] || "Desconocido"),
    }));

    return enrichedExercises;
  } catch (error) {
    console.error("Error fetching exercises or muscles:", error);
    throw error;
  }
};
