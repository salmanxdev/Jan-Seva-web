// src/page/auth/login.js
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase";
import { doc, getDoc } from "firebase/firestore";

/**
 * Handles user login with Firebase Auth and Firestore role check.
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {function} navigate - React Router navigate function
 */
export async function handleLogin(email, password, navigate) {
  try {
    // 1️⃣ Sign in with Firebase Auth
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    console.log("Logged-in UID:", uid);

    // 2️⃣ Fetch Firestore user document
    const userDoc = await getDoc(doc(db, "users", uid));

    if (!userDoc.exists()) {
      alert("No user data found in Firestore.");
      return;
    }

    const role = userDoc.data().role;

    // 3️⃣ Optionally store role in localStorage for UI purposes
    localStorage.setItem("role", role);

    // 4️⃣ Navigate using React Router after successful login
    if (role === "admin") {
      navigate("/dashboard");   // admin route
    } else if (role === "department") {
      navigate("/department");  // department route
    } else {
      alert("You are not authorized to access this dashboard.");
    }
  } catch (error) {
    console.error("Login error:", error.message);
    alert(error.message);
  }
}