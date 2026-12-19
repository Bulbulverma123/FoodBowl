// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAuth, GoogleAuthProvider } from "firebase/auth";

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_APIKEY || "AIzaSyBvQvQvQvQvQvQvQvQvQvQvQvQvQvQvQvQ", // Replace with your actual API key
//   authDomain: "foodappfoodbowl.firebaseapp.com",
//   projectId: "foodappfoodbowl",
//   storageBucket: "foodappfoodbowl.firebasestorage.app",
//   messagingSenderId: "39650015781",
//   appId: "1:39650015781:web:52a8802fb98f2c5da49dcc"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // Initialize Firebase Auth
// const auth = getAuth(app);

// // Configure Google Auth Provider
// const googleProvider = new GoogleAuthProvider();
// googleProvider.setCustomParameters({
//   prompt: 'select_account'
// });

// export { app, auth, googleProvider };

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBKo8Rz7PhUP_kdcJb8ISzidgmJG_uK19A",
  authDomain: "foodbowl-bulbul.firebaseapp.com",
  projectId: "foodbowl-bulbul",
  storageBucket: "foodbowl-bulbul.firebasestorage.app",
  messagingSenderId: "909054191685",
  appId: "1:909054191685:web:ee58e4ecedee62d1369b2c",
  measurementId: "G-PYTWB7ZX9B"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account"
});

export { app, auth, googleProvider };