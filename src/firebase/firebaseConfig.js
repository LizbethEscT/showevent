// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBWVMXr9ChlIMW8Urf_JhxE3KzTtWwoP94",
  authDomain: "showevent-cfd89.firebaseapp.com",
  projectId: "showevent-cfd89",
  storageBucket: "showevent-cfd89.firebasestorage.app",
  messagingSenderId: "13331877828",
  appId: "1:13331877828:web:8f17d6a11f1d3bc4f09e91"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};