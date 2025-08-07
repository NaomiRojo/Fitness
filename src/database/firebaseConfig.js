import { initializeApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
    apiKey: "AIzaSyDGv4nNlBAHQLc-OLKtGVirXs21kjZ6-60",
    authDomain: "fitness-dd9d7.firebaseapp.com",
    projectId: "fitness-dd9d7",
    storageBucket: "fitness-dd9d7.firebasestorage.app",
    messagingSenderId: "612876938587",
    appId: "1:612876938587:web:09d9ad433d8ebcc89bbe7e"
};

const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});
const firestore = getFirestore(app);

export { auth, firestore };
