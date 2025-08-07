# Fitness App

Fitness App es una aplicación móvil diseñada en **React Native** que permite a los usuarios gestionar sus rutinas de ejercicio, realizar un seguimiento de su progreso y alcanzar objetivos de entrenamiento.

## Características Principales

- **Gestión de Ejercicios:** Lista ejercicios con imágenes, nombres y series.
- **Seguimiento de Progreso:** Registro de ejercicios completados, calorías quemadas y tiempo invertido.
- **Interfaz Amigable:** Navegación fluida y diseño intuitivo para facilitar su uso.
- **Context API:** Manejo del estado global para compartir datos como calorías, minutos y ejercicios realizados.

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalados los siguientes elementos:

- [Node.js](https://nodejs.org/) (versión 14 o superior)
- [Expo CLI](https://expo.dev/) (para ejecutar la aplicación)
- Un emulador Android/iOS o un dispositivo físico con la app Expo Go instalada.

## Instalación

Sigue estos pasos para ejecutar la aplicación en tu entorno local:

1. **Clona el repositorio**:
   Extrae el archivo descargado o clona el proyecto (si está en algún repositorio).

   ```bash
   unzip fitness3.zip
   cd fitness3
2. Instala las dependencias: Ejecuta el siguiente comando en el directorio del proyecto:

npm install 
npm install @react-native-async-storage/async-storage@^2.1.0 \
            @react-navigation/native@^7.0.3 \
            @react-navigation/native-stack@^7.1.0 \
            @react-navigation/stack@^7.0.5 \
            axios@^1.7.7 \
            firebase@^11.0.2 \
            react-native-fast-image@^8.6.3 \
            react-navigation@^4.4.4 \
            react-navigation-stack@^2.10.4 \
            react-native-image-picker@^7.2.2


3. Inicia el proyecto: 

npx expo start

4. Prueba la app:

Escanea el código QR en la terminal con la app Expo Go.
O ejecuta el proyecto en un emulador Android/iOS.