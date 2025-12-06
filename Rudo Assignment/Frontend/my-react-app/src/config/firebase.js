// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getMessaging, getToken } from "firebase/messaging";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDNB3srRdFPh2fnDWwexvnti_8u_x8FLHM",
  authDomain: "rudo-assignment.firebaseapp.com",
  projectId: "rudo-assignment",
  storageBucket: "rudo-assignment.firebasestorage.app",
  messagingSenderId: "223658681986",
  appId: "1:223658681986:web:861e72f2616eb96293b69b",
  measurementId: "G-9JL7Q8V9FQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Initialize Analytics (optional)
let analytics = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

// Initialize Messaging (optional)
let messaging = null;
if (typeof window !== 'undefined' && 'Notification' in window) {
  try {
    messaging = getMessaging(app);
  } catch (error) {
    console.log('Messaging not available:', error);
  }
}

export { app, auth, analytics, messaging };

