// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD4CMz-Nm-zDdlvedkZKT72MnxYhe0tChI",
  authDomain: "jan-seva-firebase.firebaseapp.com",
  projectId: "jan-seva-firebase",
  storageBucket: "jan-seva-firebase.firebasestorage.app",
  messagingSenderId: "298758298021",
  appId: "1:298758298021:web:adb70ae0283167ed3bf04c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services for use across the app
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;