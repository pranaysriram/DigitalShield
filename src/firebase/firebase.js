// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBEf_Dy9Gb-CX5HF7NYOxNFiYEX8QeNgbs",
  authDomain: "digital-shield-3f151.firebaseapp.com",
  projectId: "digital-shield-3f151",
  storageBucket: "digital-shield-3f151.firebasestorage.app",
  messagingSenderId: "320244594169",
  appId: "1:320244594169:web:1a24b99b27ec442497f928",
  measurementId: "G-KXBTF3Z4N3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);

export { db };