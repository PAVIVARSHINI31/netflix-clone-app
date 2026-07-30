// 🔥 Firebase imports
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  updateProfile
} from "firebase/auth";

import { 
  getFirestore, 
  collection, 
  addDoc 
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};


const app = initializeApp(firebaseConfig);


const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    
    await updateProfile(user, {
      displayName: name
    });

    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });

    console.log("Signup success ✅");

  } catch (error) {
    console.log(error);

    const message = error?.code
      ? error.code.split('/')[1].split('-').join(" ")
      : "Something went wrong";

    alert(message);
  }
};



const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    console.log("Login success ✅");
  } catch (error) {
    console.log(error);

    const message = error?.code
      ? error.code.split('/')[1].split('-').join(" ")
      : "Something went wrong";

    alert(message);
  }
};


const logout = async () => {
  try {
    await signOut(auth);
    console.log("Logout success ✅");
  } catch (error) {
    console.log(error);
  }
};


export { auth, db, signup, login, logout };