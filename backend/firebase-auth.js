
 // Firebase Authentication for Protein Power

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDssCxVAJxrVdHhQ1mZNg1aCZpO6KER2qM",
  authDomain: "protein-power-504ba.firebaseapp.com",
  projectId: "protein-power-504ba",
  storageBucket: "protein-power-504ba.firebasestorage.app",
  messagingSenderId: "834538763960",
  appId: "1:834538763960:web:1cc724bd179297ff25664d",
  measurementId: "G-359Z92SNXS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
window.proteinPowerAuth = auth;
const googleProvider = new GoogleAuthProvider();

// Website elements
const signInButton = document.getElementById("googleSignInBtn");
const membershipAccount = document.getElementById("membershipAccount");

// Create profile area
const profileArea = document.createElement("div");
profileArea.id = "userProfile";
profileArea.style.cssText = `
  display: none;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border: 1px solid #39ff14;
  border-radius: 12px;
  color: white;
`;

profileArea.innerHTML = `
  <div id="avatarFallback"
    style="
      width:40px;
      height:40px;
      border-radius:50%;
      background:#f1f3f4;
      display:flex;
      align-items:center;
      justify-content:center;
      overflow:hidden;
      flex-shrink:0;
    ">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="#202124"
      aria-label="Default profile avatar">
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7v1H4z"/>
    </svg>
  </div>
  <img id="userPhoto" alt="Profile picture"
    style="width:40px;height:40px;border-radius:50%;object-fit:cover;display:none;">
  <span id="userName" style="font-weight:bold;"></span>
  <button id="logoutBtn" type="button"
    style="padding:8px 12px;cursor:pointer;">
    Logout
  </button>
`;

if (signInButton) {
  signInButton.insertAdjacentElement("afterend", profileArea);
}

// Google sign-in
if (signInButton) {
  signInButton.addEventListener("click", async () => {
    try {
      signInButton.disabled = true;
      signInButton.textContent = "Signing in...";

      await signInWithPopup(auth, googleProvider);

    } catch (error) {
      console.error("Google sign-in error:", error);
      alert("Sign-in failed: " + error.message);

    } finally {
      signInButton.disabled = false;
      signInButton.textContent = "Sign in with Google";
    }
  });
}

// Logout
const logoutButton = profileArea.querySelector("#logoutBtn");

logoutButton.addEventListener("click", async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Logout error:", error);
    alert("Logout failed: " + error.message);
  }
});

// Track login state
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Logged in:", user.displayName, user.email);

    document.getElementById("userName").textContent =
      user.displayName || "Protein Power User";

    // Update My Account name
    const accountUserName = document.getElementById("accountUserName");
    if (accountUserName) {
      accountUserName.textContent =
        user.displayName || "Protein Power User";
    }

    const photo = document.getElementById("userPhoto");
    const avatarFallback = document.getElementById("avatarFallback");

    if (user.photoURL) {
      photo.onload = () => {
        photo.style.display = "block";
        avatarFallback.style.display = "none";
      };

      photo.onerror = () => {
        photo.style.display = "none";
        avatarFallback.style.display = "flex";
      };

      photo.src = user.photoURL;
    } else {
      photo.style.display = "none";
      avatarFallback.style.display = "flex";
    }

    if (signInButton) signInButton.style.display = "none";
    profileArea.style.display = "flex";

    // Show membership account after login
    if (membershipAccount) {
      membershipAccount.style.display = "block";
    }

  } else {
    console.log("No user signed in.");

    profileArea.style.display = "none";

    if (signInButton) {
      signInButton.style.display = "inline-block";
    }

    // Hide membership account after logout
    if (membershipAccount) {
      membershipAccount.style.display = "none";
    }
  }
});
