import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBIlZgnme8e14Ewx4ajFfaXsyAkOLt3hyo",
  authDomain: "splitpay-ac81e.firebaseapp.com",
  projectId: "splitpay-ac81e",
  storageBucket: "splitpay-ac81e.firebasestorage.app",
  messagingSenderId: "745292805230",
  appId: "1:745292805230:web:523d0fa8299cacd305227f",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);