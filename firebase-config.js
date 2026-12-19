// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAHYtFIYTe7SNWAHDmxYiYCxwNWi2JjC2I",
  authDomain: "caja-cocina-728af.firebaseapp.com",
  projectId: "caja-cocina-728af",
  storageBucket: "caja-cocina-728af.firebasestorage.app",
  messagingSenderId: "228843746838",
  appId: "1:228843746838:web:d67222f34e376186a22737",
  measurementId: "G-G5BNX3B070"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
