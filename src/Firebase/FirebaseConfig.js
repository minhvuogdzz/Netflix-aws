import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = { 
  apiKey : "AIzaSyA0woYw4YNjnhGjuX3xqPG-rV6xeo66sWw" , 
  authDomain : "netflix-and.firebaseapp.com" , 
  projectId : "netflix-and" , 
  storageBucket : "netflix-and.firebasestorage.app" , 
  messagingSenderId : "53383350812" , 
  appId : "1:53383350812:web:eb390a9bc08aef28ba6dd9" , 
  measurementId : "G-RQST3VKY7N" 
};

// Initialize Firebase
export const FirebaseApp = initializeApp(firebaseConfig);
export const db = getFirestore(FirebaseApp);
const analytics = getAnalytics(FirebaseApp);
