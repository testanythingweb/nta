// firebase.js — NTA Parody Firebase Config
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA63WhXYSnMu74WNj7llDwykgi8y8BStVQ",
  authDomain: "nta-gov-in.firebaseapp.com",
  projectId: "nta-gov-in",
  storageBucket: "nta-gov-in.firebasestorage.app",
  messagingSenderId: "600291533889",
  appId: "1:600291533889:web:6a7956463f7a093b50d2c0",
  measurementId: "G-F7X81EGZ4X"
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);