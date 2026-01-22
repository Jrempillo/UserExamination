// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  GoogleAuthProvider,
  FacebookAuthProvider,
  OAuthProvider,
} from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyCMt-mLyqdXBkS-uFG4vGffQumEuVHoaPM",
  authDomain: "exam-ae401.firebaseapp.com",
  projectId: "exam-ae401",
  storageBucket: "exam-ae401.firebasestorage.app",
  messagingSenderId: "1018410497893",
  appId: "1:1018410497893:web:4d059e87d0744eb4b6538c",
  measurementId: "G-THDJ3G0EN9",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // Export this to use in App.js
export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();
export const appleProvider = new OAuthProvider("apple.com");
