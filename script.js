
// ================= CONTACT FORM =================
const form = document.querySelector(".contact-form");
const note = document.querySelector(".form-note");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    note.textContent = "Thanks. Beast Gym will contact you soon.";
    form.reset();
  });
}

// ================= BMI CALCULATOR + GRAPH =================
let chart;

function calculateBMI() {
  let weight = document.getElementById("weight").value;
  let height = document.getElementById("height").value;

  let result = document.getElementById("bmiResult");

  if (!weight || !height) {
    result.innerText = "Enter values!";
    return;
  }

  let bmi = weight / (height * height);

  let category = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "orange";
  } else if (bmi < 24.9) {
    category = "Normal";
    color = "green";
  } else if (bmi < 29.9) {
    category = "Overweight";
    color = "yellow";
  } else {
    category = "Obese";
    color = "red";
  }

  result.innerHTML =
    "BMI: " + bmi.toFixed(2) + "<br>" +
    "Category: " + category;

  const ctx = document.getElementById("bmiChart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Your BMI"],
      datasets: [{
        label: "BMI Value",
        data: [bmi],
        borderColor: color,
        fill: false
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          max: 40
        }
      }
    }
  });
}

// ================= FIREBASE AUTH =================
import { auth } from "./firebase.js";
import { signOut, onAuthStateChanged } 
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// ================= SHOW USER + PROTECT PAGE =================
onAuthStateChanged(auth, (user) => {
  if (user) {
    let userText = document.getElementById("userEmail");
    if (userText) {
      userText.innerText = "👤 " + user.email;
    }
  } else {
    window.location.href = "login.html";
  }
});

// ================= LOGOUT =================
window.logout = function () {
  signOut(auth)
    .then(() => {
      alert("Logged out successfully!");
      window.location.href = "login.html";
    })
    .catch((error) => {
      console.log(error);
    });
};