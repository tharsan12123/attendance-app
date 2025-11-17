// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBuJy3zsf64T51NjWXkIgH3HY6nRiFaN_0",
  authDomain: "attendance-app-19e22.firebaseapp.com",
  projectId: "attendance-app-19e22",
  storageBucket: "attendance-app-19e22.firebasestorage.app",
  messagingSenderId: "569832505966",
  appId: "1:569832505966:web:40c0d0adb1ef2c102f5c7f",
  measurementId: "G-7R0TJ6FWKB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getDatabase(app);