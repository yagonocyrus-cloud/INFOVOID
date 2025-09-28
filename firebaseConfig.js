import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyD6Piybff0U1fEahU6dBrOoZ6uZDqP5dTM",
  authDomain: "infovoid-59171.firebaseapp.com",
  projectId: "infovoid-59171",
  storageBucket: "infovoid-59171.firebasestorage.app",
  messagingSenderId: "250893026563",
  appId: "1:250893026563:web:f5690c7276faddccc21536"
};

const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
