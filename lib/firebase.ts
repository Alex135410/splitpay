// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBIlZgnme8e14Ewx4ajFfaXsyAkOLt3hyo",
  authDomain: "splitpay-ac81e.firebaseapp.com",
  projectId: "splitpay-ac81e",
  storageBucket: "splitpay-ac81e.firebasestorage.app",
  messagingSenderId: "745292805230",
  appId: "1:745292805230:web:523d0fa8299cacd305227f",
  measurementId: "G-1XPCJDBC7T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);