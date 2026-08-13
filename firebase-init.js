// Firebase initialization — shared by index.html and admin.html
// These values are safe to be public (they identify the project, not secrets).
// Real protection comes from Firestore Security Rules (see README instructions).
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAXFoUj21s4LJJ7xA7yKFO44DuZe5xV6PA",
  authDomain: "mirmiya-realestate.firebaseapp.com",
  projectId: "mirmiya-realestate",
  storageBucket: "mirmiya-realestate.firebasestorage.app",
  messagingSenderId: "335140972424",
  appId: "1:335140972424:web:60008065aa0dd5076efc3d",
  measurementId: "G-2FLJRTF1HX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
