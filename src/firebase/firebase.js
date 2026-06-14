import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD8grATkye68Fl8ap52TOIPkzk7GKhAqIc",
  authDomain: "olga-therapy.firebaseapp.com",
  projectId: "olga-therapy",
  storageBucket: "olga-therapy.firebasestorage.app",
  messagingSenderId: "548509147154",
  appId: "1:548509147154:web:3a1e474622fdd8dbfc38cb",
  measurementId: "G-E5Q48XXVVW"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);