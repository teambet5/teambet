
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
  getAuth,
  onAuthStateChanged,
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

const message = document.getElementById("dashboardMessage");

if (message) {
  message.innerText = "Checking Admin Access...";
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
  if (message) {
    message.innerText = "No Firebase User Session Found";
  }
  return;
  }

  try {
    const adminCheck = await get(
      ref(db, "admin/" + user.uid)
    );

    if (adminCheck.val() === true) {
      if (message) {
        message.innerText = "Welcome Admin!";
      }

      const email = document.getElementById("adminEmail");
      if (email) email.innerText = user.email;
    } else {
      await signOut(auth);
      window.location.replace("admin.html");
    }

  } catch (error) {
    console.error("Dashboard Error:", error);

    if (message) {
      message.innerText = "Access Error: " + error.message;
    }
  }
});

window.logoutAdmin = async function () {
  try {
    await signOut(auth);
    window.location.replace("admin.html");
  } catch (error) {
    alert(error.message);
  }
};
