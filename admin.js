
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
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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
    const result = await signInWithEmailAndPassword(
      auth, email, password
    );

    const adminCheck = await get(
      ref(db, "admins/" + result.user.uid)
    );
    console.log("Login UID:", result.user.uid);
console.log("Admin Data:", adminCheck.val());

if (adminCheck.val() === true) {
  message.innerText = "Admin Login Successful!";
  window.location.href = "dashboard.html";
} else {
  await signOut(auth);
  message.innerText = "Access Denied: Not an Admin";
}
console.log("Login UID:", result.user.uid);
console.log("Admin Data:", adminCheck.val());
    if (adminCheck.val() === true) {
      message.innerText = "Admin Login Successful!";
      window.location.href = "dashboard.html";
    } else {
      await signOut(auth);
      message.innerText = "Access Denied: Not an Admin";
    }

  } catch (error) {
    message.innerText = error.message;
  }
};
    
