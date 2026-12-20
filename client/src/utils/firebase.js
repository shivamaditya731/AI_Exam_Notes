
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from 'firebase/auth'
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "authexamnotes-6eede.firebaseapp.com",
  projectId: "authexamnotes-6eede",
  storageBucket: "authexamnotes-6eede.firebasestorage.app",
  messagingSenderId: "967966384662",
  appId: "1:967966384662:web:bd879bf6880df1dfed8b37"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const provider=new GoogleAuthProvider();
export{auth,provider};