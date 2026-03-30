// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAPg4O3PNlCKUnR83FcaPGOhwCE5Abwkic",
  authDomain: "agoramobile-dc8fb.firebaseapp.com",
  projectId: "agoramobile-dc8fb",
  storageBucket: "agoramobile-dc8fb.firebasestorage.app",
  messagingSenderId: "369214761674",
  appId: "1:369214761674:web:9708bd547fda73e457a233",
  measurementId: "G-456WEQ03GG",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db };
