
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  getDatabase,
  ref,
  get
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAhIB4eW8AD7cVw_otGoKuSEhGIo1wXoTk",
  authDomain: "teambet-fb537.firebaseapp.com",
  databaseURL: "https://teambet-fb537-default-rtdb.firebaseio.com",
  projectId: "teambet-fb537",
  storageBucket: "teambet-fb537.firebasestorage.app",
  messagingSenderId: "20120888348",
  appId: "1:20120888348:web:8157771291b6e13f102bd9",
  measurementId: "G-QGG6FPG7Z8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

window.adminLogin = async function () {
  const email = document.getElementById("adminEmail").value;
  const password = document.getElementById("adminPassword").value;
  const message = document.getElementById("adminMessage");

  try {
    message.innerText = "Checking Admin...";

    const result = await signInWithEmailAndPassword(
      auth, email, password
    );

    const uid = result.user.uid;

    const adminCheck = await get(
      ref(db, "admin/" + uid)
    );

    console.log("Login UID:", uid);
    console.log("Admin Data:", adminCheck.val());
    message.innerText = "Admin Value: " + adminCheck.val();
    console.log("UID:", result.user.uid);
console.log("Database Path:", "admin/" + result.user.uid);
console.log("Value:", adminCheck.val());
console.log("Type:", typeof adminCheck.val());
    console.log("Admin Exists:", adminCheck.exists());

    if (adminCheck.val() === true) {
      message.innerText = "Admin Login Successful!";
      window.location.href = "./dashboard.html";
    } else {
      await signOut(auth);
      message.innerText = "Access Denied: Not an Admin";
    }

  } catch (error) {
    console.error(error);
    message.innerText = error.message;
  }
};
          
