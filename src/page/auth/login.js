import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase";
import { doc, getDoc, collection, query, where, getDocs } from "firebase/firestore";

/**
 * Handles user login with Firebase Auth and Firestore role check.
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {function} navigate - React Router navigate function
 */
export async function handleLogin(email, password, navigate) {
  try {
    console.log("🔹 Attempting login for:", email);

    // 1️⃣ Firebase Auth login
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;
    console.log("✅ Auth success, UID:", uid);

    // 2️⃣ Try Firestore users collection
    let role = null;
    let userDoc = await getDoc(doc(db, "users", uid));

    if (userDoc.exists()) {
      role = userDoc.data().role;
      console.log("✅ Found role in Firestore:", role);
    } else {
      console.warn("⚠️ No doc at /users/" + uid + ", trying query by uid field…");
      const q = query(collection(db, "users"), where("uid", "==", uid));
      const snap = await getDocs(q);

      if (!snap.empty) {
        role = snap.docs[0].data().role;
        console.log("✅ Found role via query:", role);
      } else {
        throw new Error("No user data found in Firestore for UID: " + uid);
      }
    }

    // 3️⃣ Save
    localStorage.setItem("uid", uid);
    localStorage.setItem("role", role);

    // 4️⃣ Navigate
    if (role === "admin") {
      navigate("/dashboard");
    } else if (role === "department") {
      navigate("/department");
    } else {
      throw new Error("Unauthorized role: " + role);
    }

    return { success: true, uid, role };
  } catch (err) {
    console.error("🔥 handleLogin error:", err);
    throw err; // pass back to LoginPage
  }
}