import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: "AIzaSyD39iKHSB9qGamCJukxTqXA0oZbkHRxlsM",
  authDomain: "detyra-bonus.firebaseapp.com",
  projectId: "detyra-bonus",
  storageBucket: "detyra-bonus.firebasestorage.app",
  messagingSenderId: "819624837325",
  appId: "1:819624837325:web:5f6f57439702306c68a984",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

if (Platform.OS !== "web") {
  const { getReactNativePersistence } = require("firebase/auth");
  const AsyncStorage =
    require("@react-native-async-storage/async-storage").default;
  auth.setPersistence(getReactNativePersistence(AsyncStorage));
}

export { auth };
