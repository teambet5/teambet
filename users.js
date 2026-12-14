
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

const table = document.getElementById("usersTable");
const count = document.getElementById("userCount");
const message = document.getElementById("message");
const search = document.getElementById("searchUser");

let allUsers = [];

onAuthStateChanged(auth, async (user) => {

  if (!user) {
    window.location.replace("admin.html");
    return;
  }

  try {
    const adminCheck = await get(ref(db, "admin/" + user.uid));

    if (adminCheck.val() !== true) {
      await signOut(auth);
      window.location.replace("admin.html");
      return;
    }

    await loadUsers();

  } catch (error) {
    console.error(error);
    message.textContent = "Error: " + error.message;
  }
});

async function loadUsers() {

  message.textContent = "Loading users...";
  table.replaceChildren();

  try {
    const snapshot = await get(ref(db, "users"));
    const data = snapshot.val() || {};

    allUsers = Object.entries(data).map(([uid, user]) => ({
      uid,
      ...user
    }));

    count.textContent = allUsers.length;

    renderUsers(allUsers);

  } catch (error) {
    console.error(error);
    message.textContent = "Unable to load users: " + error.message;
  }
}

function renderUsers(users) {

  table.replaceChildren();

  if (users.length === 0) {
    message.textContent = "No registered users found.";
    return;
  }

  message.textContent = "";

  users.forEach((user, index) => {

    const name =
      user.name ||
      user.fullName ||
      user.username ||
      user.displayName ||
      "Not Available";

    const email =
      user.email ||
      user.userEmail ||
      "Not Available";

    const balance = Number(
      user.points ?? user.balance ?? 0
    );

    const joined =
      user.createdAt ||
      user.created_at ||
      user.joinedAt ||
      user.registrationDate ||
      "";

    let dateText = "Not Available";

    if (joined) {
      const date = new Date(joined);

      if (!isNaN(date.getTime())) {
        dateText = date.toLocaleDateString("en-IN");
      }
    }

    const row = document.createElement("tr");

    const values = [
      index + 1,
      name,
      email,
      user.uid,
      balance.toLocaleString("en-IN"),
      "Registered",
      dateText
    ];

    values.forEach((value, i) => {
      const cell = document.createElement("td");
      cell.textContent = value;

      if (i === 5) cell.className = "status";

      row.appendChild(cell);
    });

    table.appendChild(row);
  });
}

search.addEventListener("input", () => {

  const query = search.value.toLowerCase().trim();

  const filtered = allUsers.filter(user => {

    const name = String(
      user.name || user.fullName ||
      user.username || user.displayName || ""
    ).toLowerCase();

    const email = String(
      user.email || user.userEmail || ""
    ).toLowerCase();

    return (
      name.includes(query) ||
      email.includes(query) ||
      user.uid.toLowerCase().includes(query)
    );
  });

  renderUsers(filtered);
});

document.getElementById("refreshBtn")
  .addEventListener("click", loadUsers);
