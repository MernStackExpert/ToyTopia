// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC-yhNfzUztulXq0Vk9OUdZwl9l4FxpQjQ",
  authDomain: "asigement-09.firebaseapp.com",
  projectId: "asigement-09",
  storageBucket: "asigement-09.firebasestorage.app",
  messagingSenderId: "756445507857",
  appId: "1:756445507857:web:3a431844d6497970fb5cb0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);