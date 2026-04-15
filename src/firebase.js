import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDqOrzvnEYDILXbSKLwGtwyNB07QauOYjI",
  authDomain: "my-urbansaarthi.firebaseapp.com",
  projectId: "my-urbansaarthi",
  databaseURL: "https://my-urbansaarthi-default-rtdb.firebaseio.com",
  storageBucket: "my-urbansaarthi.firebasestorage.app",
  messagingSenderId: "608551190612",
  appId: "1:608551190612:web:7951007b168f3ea3aeedc1",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export default app;
