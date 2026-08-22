import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBfMwBmWCUAN34wb4MEioko_wwjffCRIw0",
  authDomain: "portfolio-analytics-hf.firebaseapp.com",
  databaseURL: "https://portfolio-analytics-hf-default-rtdb.firebaseio.com",
  projectId: "portfolio-analytics-hf",
  storageBucket: "portfolio-analytics-hf.firebasestorage.app",
  messagingSenderId: "620573032020",
  appId: "1:620573032020:web:0027e73801b7c1d5aef7c1",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
