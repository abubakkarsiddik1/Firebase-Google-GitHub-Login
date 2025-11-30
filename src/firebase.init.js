// Do not share config
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDKup6wcuec4eeAl8D3uL5hiRFXgt9Qvyg",
  authDomain: "simple-firebase-auth-c19e8.firebaseapp.com",
  projectId: "simple-firebase-auth-c19e8",
  storageBucket: "simple-firebase-auth-c19e8.firebasestorage.app",
  messagingSenderId: "571208425834",
  appId: "1:571208425834:web:22b523b785513517834513",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
