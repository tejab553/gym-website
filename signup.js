import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

window.signup = function () {
  let email = document.getElementById("newUser").value;
  let pass = document.getElementById("newPass").value;

  if (!email || !pass) {
    document.getElementById("signupMsg").innerText = "Enter all details!";
    return;
  }

  createUserWithEmailAndPassword(auth, email, pass)
    .then(() => {
      document.getElementById("signupMsg").innerText =
        "✅ Signup successful!";
    })
    .catch((error) => {
      document.getElementById("signupMsg").innerText =
        error.message;
    });
};