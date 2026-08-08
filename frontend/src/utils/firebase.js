import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAQMaokV4DDTyTbDb6kNKleZYPIN38YZww",
  authDomain: "ai-interview-97b6b.firebaseapp.com",
  projectId: "ai-interview-97b6b",
  storageBucket: "ai-interview-97b6b.firebasestorage.app",
  messagingSenderId: "500776561304",
  appId: "1:500776561304:web:c04cbd32917667833e3eed",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider };