
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getDatabase,
  ref,
  get
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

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
  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;
  const message = document.getElementById("adminMessage");

  message.innerText = "Checking Admin...";

  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const uid = result.user.uid;

    const snapshot = await get(ref(db, "admins/" + uid));
console.log("UID:", uid, "Admin Value:", snapshot.val());
    if (snapshot.val() === true) {
      message.innerText = "Admin Login Successful!";
    } else {
      message.innerText = "You are not an authorized Admin.";
      await signOut(auth);
    }

  } catch (error) {
    message.innerText = "Error: " + error.message;
  }
};
