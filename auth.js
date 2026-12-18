
import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
    doc,
    setDoc,
    getDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

let isRegister = true;

const form = document.getElementById("authForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

document.getElementById("switchMode").addEventListener("click", () => {
    isRegister = !isRegister;

    document.getElementById("formTitle").textContent =
        isRegister ? "Register" : "Login";

    document.getElementById("description").textContent =
        isRegister
            ? "Create your account and start your green journey."
            : "Welcome back to GreenTrack.";

    document.getElementById("submitBtn").textContent =
        isRegister ? "Create Account" : "Login";

    document.getElementById("switchMode").textContent =
        isRegister
            ? "Already have an account? Login"
            : "New to GreenTrack? Create an account";

    nameInput.style.display = isRegister ? "block" : "none";
    nameInput.required = isRegister;

    message.textContent = "";
});

async function createUserProfile(user, name) {
    const userRef = doc(db, "users", user.uid);
    const userSnapshot = await getDoc(userRef);

    if (!userSnapshot.exists()) {
        await setDoc(userRef, {
            name: name,
            email: user.email,
            points: 0,
            createdAt: serverTimestamp()
        });
    }
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const name = nameInput.value.trim();

    message.textContent = "Please wait...";

    try {
        let user;

        if (isRegister) {
            if (!name) {
                throw new Error("Please enter your name.");
            }

            const result = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            user = result.user;

            await updateProfile(user, {
                displayName: name
            });

            await createUserProfile(user, name);

        } else {
            const result = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            user = result.user;

            await createUserProfile(
                user,
                user.displayName || user.email.split("@")[0]
            );
        }

        message.textContent = "Success! Opening your dashboard...";

        window.location.href = "dashboard.html";

    } catch (error) {
        console.error("GreenTrack authentication error:", error);

        message.textContent = error.message;
    }
});
