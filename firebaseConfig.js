import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyD39iKHSB9qGamCJukxTqXA0oZbkHRxlsM",
  authDomain: "detyra-bonus.firebaseapp.com",
  projectId: "detyra-bonus",
  storageBucket: "detyra-bonus.firebasestorage.app",
  messagingSenderId: "819624837325",
  appId: "1:819624837325:web:5f6f57439702306c68a984",
  measurementId: "G-P8V08N9TV9",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
