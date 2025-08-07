import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const Button = ({ title, onPress, style }) => (
  <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FF6F61', 
    paddingVertical: 15,
    paddingHorizontal: width * 0.1, 
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginVertical: 10,
    shadowColor: '#FF6F61', 
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5, 
  },
  buttonText: {
    color: '#fff',
    fontSize: width * 0.05, 
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});

export default Button;
