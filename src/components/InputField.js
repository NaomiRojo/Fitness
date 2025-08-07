import React from 'react';
import { TextInput, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window'); 

const InputField = ({ placeholder, value, onChangeText, secureTextEntry, style }) => (
  <TextInput
    style={[styles.input, style]}
    placeholder={placeholder}
    value={value}
    onChangeText={onChangeText}
    secureTextEntry={secureTextEntry}
    placeholderTextColor="#BDC3C7" 
  />
);

const styles = StyleSheet.create({
  input: {
    borderWidth: 2,
    borderColor: '#FF6F61', 
    borderRadius: 25,
    marginBottom: 20,
    fontSize: width * 0.05, 
    width: '100%',
    backgroundColor: '#F1F1F1', 
  },
});

export default InputField;
