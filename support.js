
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
 getAuth,
 onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
 getDatabase,
 ref,
 push,
 set,
 onValue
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

let currentUser = null;
let chatRef = null;

const messages = document.getElementById("messages");
const input = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");

onAuthStateChanged(auth, user => {
 if (!user) {
   messages.textContent = "Please login first.";
   sendBtn.disabled = true;
   return;
 }

 currentUser = user;
 chatRef = ref(db, `supportChats/${user.uid}/messages`);

 onValue(chatRef, snapshot => {
   messages.replaceChildren();

   const data = snapshot.val() || {};

   Object.entries(data)
    .sort((a,b) => (a[1].time || 0) - (b[1].time || 0))
    .forEach(([id, msg]) => {
      const div = document.createElement("div");
      div.className = "msg " +
        (msg.sender === "user" ? "user" : "admin");

      const body = document.createElement("div");
      body.textContent = msg.text || "";

      const time = document.createElement("div");
      time.className = "time";
      time.textContent = new Date(msg.time || 0)
        .toLocaleString();

      div.append(body,time);
      messages.appendChild(div);
    });

   messages.scrollTop = messages.scrollHeight;
 });
});

async function sendMessage(){
 const text = input.value.trim();

 if (!currentUser || !text) return;

 sendBtn.disabled = true;

 try {
   const newMessage = push(chatRef);

   await set(newMessage,{
     sender:"user",
     text:text,
     time:Date.now()
   });

   input.value = "";
 } catch(error) {
   alert("Message failed: " + error.message);
 } finally {
   sendBtn.disabled = false;
 }
}

sendBtn.addEventListener("click",sendMessage);

input.addEventListener("keydown",e=>{
 if(e.key === "Enter") sendMessage();
});
