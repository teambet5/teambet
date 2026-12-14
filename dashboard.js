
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

onAuthStateChanged(auth, async (user) => {

  if (!user) {
    window.location.replace("admin.html");
    return;
  }

  try {

    // Verify Admin
    const adminCheck = await get(
      ref(db, "admin/" + user.uid)
    );

    if (adminCheck.val() !== true) {
      await signOut(auth);
      window.location.replace("admin.html");
      return;
    }

    // Welcome Admin
    const email = document.getElementById("adminEmail");
    if (email) email.innerText = user.email;

    // Get All Registered Users
    const usersSnapshot = await get(ref(db, "users"));

    const users = usersSnapshot.val() || {};

    const totalUsers = Object.keys(users).length;

    // Calculate Total Virtual Points
    let totalPoints = 0;

    Object.values(users).forEach(userData => {
      totalPoints += Number(
        userData.points ?? userData.balance ?? 0
      );
    });

    // Update Dashboard
    document.getElementById("totalUsers").innerText = totalUsers;

    document.getElementById("totalPoints").innerText =
      totalPoints.toLocaleString("en-IN");

    console.log("Total Users:", totalUsers);

  } catch (error) {

    console.error("Dashboard Error:", error);

    document.getElementById("totalUsers").innerText = "Error";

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
