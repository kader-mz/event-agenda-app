// Import des fonctions Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Configuration Firebase (celle que tu as copiée)
const firebaseConfig = {
  apiKey: "AIzaSyDitTrDLx3BGlhqWSkwSpADLYuOBKbCOkI",
  authDomain: "eventapp-cbf9d.firebaseapp.com",
  projectId: "eventapp-cbf9d",
  storageBucket: "eventapp-cbf9d.firebasestorage.app",
  messagingSenderId: "957286777175",
  appId: "1:957286777175:web:8a4622f506a77fab363e12",
  measurementId: "G-5ZFS63DRCY",
};

// Initialisation de Firebase
const app = initializeApp(firebaseConfig);

// Initialisation des services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
