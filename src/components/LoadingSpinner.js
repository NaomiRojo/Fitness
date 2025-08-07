import React from 'react';
import { ActivityIndicator, View, StyleSheet, Dimensions } from 'react-native';

const { height } = Dimensions.get('window'); 

const LoadingSpinner = () => (
  <View style={styles.container}>
    <ActivityIndicator size="large" color="#FF6F61" /> {/* Cargador con color vibrante */}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: height, 
    backgroundColor: '#fff', 
  },
});

export default LoadingSpinner;
