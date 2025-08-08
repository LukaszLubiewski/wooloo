import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyCXd4HR8OECsIeE9Dw2q7OBnbbV6j0UXnY",
  authDomain: "wooloo-aa88a.firebaseapp.com",
  projectId: "wooloo-aa88a",
  storageBucket: "wooloo-aa88a.firebasestorage.app",
  messagingSenderId: "677668833056",
  appId: "1:677668833056:web:c35b37c061934a5bb53945"
};

initializeApp(firebaseConfig);
export const firestore = getFirestore();
export const auth = getAuth();
export const storage = getStorage();