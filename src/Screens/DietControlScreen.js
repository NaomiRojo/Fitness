import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Alert, StyleSheet, Dimensions } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { db, storage } from '../database/firebaseConfig'; 

const { width } = Dimensions.get('window'); // Dimensiones de la pantalla

const DietControlScreen = ({ navigation }) => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [image, setImage] = useState(null);

  useEffect(() => {
    (async () => {
      const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
      const mediaLibraryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (cameraPermission.status !== 'granted' || mediaLibraryPermission.status !== 'granted') {
        Alert.alert('Permisos necesarios', 'Se requieren permisos para acceder a la cámara y la galería.');
      }
    })();
  }, []);

  const calculateBMI = () => {
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height) / 100; // Convertir a metros
    if (!weightNum || !heightNum) {
      Alert.alert('Error', 'Por favor, ingresa datos válidos.');
      return null;
    }
    return (weightNum / (heightNum * heightNum)).toFixed(2);
  };

  const uploadImage = async () => {
    if (!image) return null;
    const fileName = image.uri.split('/').pop();
    const reference = storage.ref(`user_images/${fileName}`);
    try {
      await reference.putFile(image.uri);
      return await reference.getDownloadURL();
    } catch (error) {
      Alert.alert('Error al subir la imagen', error.message);
      return null;
    }
  };

  const handleSave = async () => {
    try {
      const bmi = calculateBMI();
      if (!bmi) return;
      const diet = getDietRecommendation(bmi);
      const imageUrl = await uploadImage();
      await db.collection('diet_records').add({
        weight,
        height,
        bmi,
        diet,
        imageUrl,
        createdAt: new Date(),
      });
      Alert.alert('Éxito', 'Registro guardado correctamente.');
      navigation.navigate('DietRecommendations', { bmi, diet, imageUrl });
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const selectImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const takePhoto = async () => {
    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Control de Dieta</Text>
      <TextInput
        placeholder="Peso (kg)"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
        style={styles.input}
      />
      <TextInput
        placeholder="Altura (cm)"
        keyboardType="numeric"
        value={height}
        onChangeText={setHeight}
        style={styles.input}
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={takePhoto}>
          <Text style={styles.buttonText}>Sacar Foto</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={selectImage}>
          <Text style={styles.buttonText}>Seleccionar Foto</Text>
        </TouchableOpacity>
      </View>
      {image && <Image source={{ uri: image.uri }} style={styles.image} />}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.buttonText}>Guardar Registro</Text>
      </TouchableOpacity>
    </View>
  );
};

const getDietRecommendation = (bmi) => {
  const bmiValue = parseFloat(bmi);
  if (bmiValue < 18.5) {
    return 'Dieta alta en calorías y proteínas.';
  } else if (bmiValue < 24.9) {
    return 'Dieta equilibrada y saludable.';
  } else if (bmiValue < 29.9) {
    return 'Dieta baja en carbohidratos y grasas.';
  } else {
    return 'Dieta baja en calorías y supervisada por un nutricionista.';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F1F1',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: width * 0.08,
    fontWeight: 'bold',
    color: '#E63946',
    marginBottom: 20,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  input: {
    width: '100%',
    padding: 12,
    marginVertical: 10,
    backgroundColor: '#FFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E63946',
    fontSize: width * 0.05,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 15,
  },
  button: {
    flex: 1,
    padding: 12,
    backgroundColor: '#E63946',
    marginHorizontal: 5,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: width * 0.045,
    color: '#FFF',
    fontWeight: 'bold',
  },
  image: {
    width: '100%',
    height: 250,
    marginTop: 20,
    borderRadius: 15,
    resizeMode: 'cover',
  },
  saveButton: {
    padding: 15,
    backgroundColor: '#2A9D8F',
    marginTop: 20,
    width: '100%',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default DietControlScreen;
