import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: "AIzaSyAqAEiCZ6X9vhRwordFSJFJzXUFlgt7ri8",
    authDomain: "urbansaarthi-a2684.firebaseapp.com",
    projectId: "urbansaarthi-a2684",
    storageBucket: "urbansaarthi-a2684.firebasestorage.app",
    messagingSenderId: "198130402043",
    appId: "1:198130402043:web:7422f6fc5877d63513665e",
    measurementId: "G-R519S7Q2SH",
    databaseURL: "https://urbansaarthi-a2684-default-rtdb.firebaseio.com",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const storage = getStorage(app);
