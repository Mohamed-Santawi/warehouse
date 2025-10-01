// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCnZXn7cgaM59OQHG5MWy2qo3LR_qVx-h4", // Replace with your actual API key
  authDomain: "warehouse-7f5d4.firebaseapp.com",
  projectId: "warehouse-7f5d4",
  storageBucket: "warehouse-7f5d4.firebasestorage.app",
  messagingSenderId: "627580841059",
  appId: "1:627580841059:web:fb6c6630efb1e0cef71c56",
  measurementId: "G-9FXXH7F8VF",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
