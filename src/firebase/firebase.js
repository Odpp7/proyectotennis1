import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"


const firebaseConfig = {
  apiKey: "AIzaSyC-pYffAm_grXbklvvj7i6F5ggInaZmP_E",
  authDomain: "reactfirebase1-1a283.firebaseapp.com",
  projectId: "reactfirebase1-1a283",
  storageBucket: "reactfirebase1-1a283.firebasestorage.app",
  messagingSenderId: "258658267555",
  appId: "1:258658267555:web:fbe6c293b5c6959b2b2a16"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);