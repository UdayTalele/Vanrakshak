import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyBXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "vanrakshak-902a8.firebaseapp.com",
  databaseURL: "https://vanrakshak-902a8-default-rtdb.firebaseio.com",
  projectId: "vanrakshak-902a8",
  storageBucket: "vanrakshak-902a8.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890abcdef"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
