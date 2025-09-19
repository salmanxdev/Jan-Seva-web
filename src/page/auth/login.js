// src/page/auth/login.js
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase";
import { doc, getDoc } from "firebase/firestore";

export async function handleLogin(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    // Fetch role from Firestore
    const userDoc = await getDoc(doc(db, "users", uid));
    const role = userDoc.data().role;

    if (role === "admin") {
      window.location.href = "/admin-dashboard";
    } else if (role === "department") {
      window.location.href = "/department-dashboard";
    }
  } catch (error) {
    console.error(error.message);
    alert(error.message);
  }
}