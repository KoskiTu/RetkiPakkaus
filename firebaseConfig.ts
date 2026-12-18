import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "SUN_API_KEY",
  authDomain: "SUN_PROJECT.firebaseapp.com",
  projectId: "SUN_PROJECT_ID",
  storageBucket: "SUN_PROJECT.appspot.com",
  messagingSenderId: "SUN_SENDER_ID",
  appId: "SUN_APP_ID",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
