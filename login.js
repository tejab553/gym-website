import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

window.login = function () {
  let email = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, pass)
    .then(() => {
      window.location.href = "index.html";
    })
    .catch((error) => {
      document.getElementById("loginMsg").innerText =
        error.message;
    });
};