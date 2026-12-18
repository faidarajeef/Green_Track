
import { initializeApp } from
    "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import { getFirestore } from
    "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

import { getAuth } from
    "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDR6RLEXaaenQ8YBeoTt_r1U_j4UnfyMt8",
    authDomain: "greentrack-2b523.firebaseapp.com",
    projectId: "greentrack-2b523",
    storageBucket: "greentrack-2b523.firebasestorage.app",
    messagingSenderId: "889475819761",
    appId: "1:889475819761:web:279bf99bc53216bfbe2150"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
