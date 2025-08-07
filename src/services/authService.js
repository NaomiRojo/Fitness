import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

export const loginWithEmailAndPassword = async (email, password) => {
  const auth = getAuth(); 
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log("Usuario autenticado:", userCredential.user);
    return userCredential.user; 
  } catch (error) {

    switch (error.code) {
      case 'auth/invalid-email':
        console.error("El correo electrónico no es válido.");
        break;
      case 'auth/user-disabled':
        console.error("El usuario está deshabilitado.");
        break;
      case 'auth/user-not-found':
        console.error("El usuario no se encuentra registrado.");
        break;
      case 'auth/wrong-password':
        console.error("La contraseña es incorrecta.");
        break;
      default:
        console.error("Error de autenticación:", error.code, error.message);
    }
    throw error; 
  }
};
