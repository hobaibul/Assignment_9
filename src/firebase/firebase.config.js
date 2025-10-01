
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"
 
const firebaseConfig = {
  apiKey: "AIzaSyBgzkz2m0gTFoNIbLyf4o6FzfVdEFBMfn8",
  authDomain: "nextgenjob-7a152.firebaseapp.com",
  projectId: "nextgenjob-7a152",
  storageBucket: "nextgenjob-7a152.firebasestorage.app",
  messagingSenderId: "630443870288",
  appId: "1:630443870288:web:59071eed15268e99266955"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
