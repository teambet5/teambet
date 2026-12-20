
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
 getAuth,
 onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
 getDatabase,
 ref,
 get,
 onValue,
 push,
 set
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js"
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

const users = document.getElementById("users");
const messages = document.getElementById("messages");
const reply = document.getElementById("reply");
const sendBtn = document.getElementById("send");

let selectedUID = null;
let isAdmin = false;

onAuthStateChanged(auth, async user => {
 if (!user) {
   users.textContent = "Please login with admin account.";
   return;
 }

 try {
   const adminSnap = await get(ref(db,"admin/" + user.uid));

   if (!adminSnap.exists() || adminSnap.val() !== true) {
     users.textContent = "Access denied: Admin only.";
     return;
   }

   isAdmin = true;
   loadUsers();

 } catch(error) {
   users.textContent = "Permission error: " + error.message;
 }
});

function loadUsers(){
 onValue(ref(db,"supportChats"), snapshot => {
   users.replaceChildren();

   const data = snapshot.val() || {};
   const ids = Object.keys(data);

   if (!ids.length) {
     users.textContent = "No support messages yet.";
     return;
   }

   ids.forEach(uid => {
     const item = document.createElement("div");
     item.className = "person";
     item.textContent = "User: " + uid;
     item.addEventListener("click",()=>openChat(uid));
     users.appendChild(item);
   });
 });
}

function openChat(uid){
 selectedUID = uid;

 const chatRef = ref(
   db, "supportChats/" + uid + "/messages"
 );

 onValue(chatRef, snapshot => {
   if(selectedUID !== uid) return;

   messages.replaceChildren();

   const data = snapshot.val() || {};

   Object.entries(data)
    .sort((a,b)=>(a[1].time || 0)-(b[1].time || 0))
    .forEach(([id,msg])=>{
      const div = document.createElement("div");
      div.className = "msg " +
        (msg.sender === "user" ? "user" : "admin");

      div.textContent =
        (msg.sender === "user" ? "User: " : "Support: ") +
        msg.text;

      messages.appendChild(div);
    });

   messages.scrollTop = messages.scrollHeight;
 });
}

async function sendReply(){
 const text = reply.value.trim();

 if(!isAdmin || !selectedUID || !text) return;

 sendBtn.disabled = true;

 try {
   const chatRef = ref(
     db,"supportChats/" + selectedUID + "/messages"
   );

   const newMessage = push(chatRef);

   await set(newMessage,{
     sender:"admin",
     text:text,
     time:Date.now()
   });

   reply.value = "";

 } catch(error) {
   alert("Reply failed: " + error.message);
 } finally {
   sendBtn.disabled = false;
 }
}

sendBtn.addEventListener("click",sendReply);

reply.addEventListener("keydown",e=>{
 if(e.key === "Enter") sendReply();
});
