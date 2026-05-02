// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// 🔴 REPLACE THIS WITH YOUR OWN CONFIG FROM FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyAfjotstxjt8WHKBxXKcwE0zq3L4Emt2OY",
  authDomain: "beast-gym-3ae49.firebaseapp.com",
  projectId:  "beast-gym-3ae49",
  storageBucket:"beast-gym-3ae49.firebasestorage.app",
  messagingSenderId: "217625344398",
  appId:"1:217625344398:web:f34cd52488567992360cdf",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth
export const auth = getAuth(app);