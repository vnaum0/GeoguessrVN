// src/config/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBkPBJAXQFYLoLbiJPGdscOTSwIK2j6Nyc",
  authDomain: "geoguessrcl.firebaseapp.com",
  projectId: "geoguessrcl",
  storageBucket: "geoguessrcl.firebasestorage.app",
  messagingSenderId: "732601128615",
  appId: "1:732601128615:web:857342f0bf3623cd0aad82"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);