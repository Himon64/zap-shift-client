import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_apiKey,
  authDomain:import.meta.env.VITE_authDomain,
  projectid:import.meta.env.VITE_projectid,
  storageBucket:import.meta.env.VITE_storageBucket,
  messagingSenderid:import.meta.env.VITE_messagingSenderid,
  appid:import.meta.env.VITE_appid
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);