// ================================
// FIREBASE CONFIGURATION
// ================================
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDBWEWXf21OhK_5vkAqORNauA01cHc6llo",
  authDomain: "eshuli-tv-web.firebaseapp.com",
  databaseURL: "https://eshuli-tv-web-default-rtdb.firebaseio.com",
  projectId: "eshuli-tv-web",
  storageBucket: "eshuli-tv-web.firebasestorage.app",
  messagingSenderId: "242453547944",
  appId: "1:242453547944:web:4c3dbe62dda0e43ac5ab9d",
  measurementId: "G-5BPGD56EK3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const rtdb = getDatabase(app);

// Export Firebase services for use in other modules
export { app, analytics, auth, db, storage, rtdb };

console.log('%c Firebase Initialized Successfully! ', 'background: #00FF00; color: #1a1a1a; font-size: 12px; padding: 5px;');
