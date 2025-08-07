import React, { useContext, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Dimensions,
  ImageBackground,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import { loginWithEmailAndPassword } from '../services/authService';

const { width, height } = Dimensions.get('window'); // Dimensiones de pantalla

const LoginScreen = ({ navigation }) => {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor, completa todos los campos.');
      return;
    }

    setLoading(true);
    try {
      const user = await loginWithEmailAndPassword(email, password);
      login(user); 
      console.log('Usuario autenticado:', user);

      navigation.navigate('Home');
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={{ uri: 'https://i.pinimg.com/236x/9e/66/9c/9e669cc4f19d654d22951387348c035d.jpg' }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>¡Bienvenido!</Text>
        <Text style={styles.subtitle}>Inicia sesión para continuar</Text>

        <TextInput
          style={styles.input}
          placeholder="Correo electrónico"
          placeholderTextColor="#666"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          placeholderTextColor="#666"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {loading ? (
          <ActivityIndicator size="large" color="#E63946" />
        ) : (
          <>
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>Iniciar Sesión</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.registerButton]}
              onPress={() => navigation.navigate('Register')}
            >
              <Text style={styles.registerText}>Registrarse</Text>
            </TouchableOpacity>
          </>
        )}

        <Text
          style={styles.footerText}
          onPress={() =>
            Alert.alert(
              '¿Olvidaste tu contraseña?',
              'Contacta al soporte para restablecer tu contraseña.'
            )
          }
        >
          ¿Olvidaste tu contraseña?
        </Text>
      </View>
    </ImageBackground>
  );
};

const colors = {
  primary: '#E63946', 
  textPrimary: '#FFFFFF', 
  textSecondary: '#AAAAAA', 
  inputBackground: 'rgba(0, 0, 0, 0.6)', 
  placeholder: '#AAAAAA', 
  overlayBackground: 'rgba(0, 0, 0, 0.8)', 
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    width: '90%',
    alignItems: 'center',
    backgroundColor: colors.overlayBackground,
    borderRadius: 20,
    padding: 25,
  },
  title: {
    fontSize: width * 0.08, // Escalado adaptable
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: width * 0.045,
    color: colors.textSecondary,
    marginBottom: 25,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: colors.inputBackground,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: width * 0.045,
    color: colors.textPrimary,
  },
  button: {
    width: '100%',
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: colors.textPrimary,
    fontWeight: 'bold',
    fontSize: width * 0.045,
    textTransform: 'uppercase',
  },
  registerButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  registerText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: width * 0.045,
  },
  footerText: {
    marginTop: 20,
    color: colors.textSecondary,
    fontSize: width * 0.04,
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;