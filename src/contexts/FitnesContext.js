import React, { createContext, useState } from "react";

const FitnessItems = createContext();

const FitnessContext = ({ children }) => {
  const [completedWorkouts, setCompletedWorkouts] = useState([]);
  const [currentWorkout, setCurrentWorkout] = useState(null);  
  const [caloriesBurned, setCaloriesBurned] = useState(0);
  const [dailyCalorieGoal, setDailyCalorieGoal] = useState(2000); 
  const [completed, setCompleted] = useState([]); 

  const addWorkout = (newWorkout) => {
    setCompletedWorkouts([...completedWorkouts, newWorkout]);
  };

  const startWorkout = (workoutData) => {
    setCurrentWorkout(workoutData);
  };

  const endWorkout = () => {
    setCurrentWorkout(null);
  };

  const updateCaloriesBurned = (calories) => {
    setCaloriesBurned(caloriesBurned + calories);
  };

  return (
    <FitnessItems.Provider
      value={{
        completedWorkouts,
        currentWorkout,
        caloriesBurned,
        dailyCalorieGoal,
        completed, 
        setCompleted, 
        addWorkout,
        startWorkout,
        endWorkout,
        updateCaloriesBurned,
        setDailyCalorieGoal, 
      }}
    >
      {children}
    </FitnessItems.Provider>
  );
};

export { FitnessContext, FitnessItems };
