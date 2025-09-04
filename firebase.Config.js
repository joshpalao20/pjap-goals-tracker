import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";




const firebaseConfig = {
  apiKey: "AIzaSyB7aeHOuGpCNZCKZIhlSByJTuG8nhjEa8s",
  authDomain: "pjap-goal-tracker.firebaseapp.com",
  projectId: "pjap-goal-tracker",
  storageBucket: "pjap-goal-tracker.firebasestorage.app",
  messagingSenderId: "980326708314",
  appId: "1:980326708314:web:62eeb5143351234f905463",
  measurementId: "G-3N222TV8CC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);