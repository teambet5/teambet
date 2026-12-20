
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

const service = document.getElementById("service");
const amount = document.getElementById("amount");
const details = document.getElementById("details");
const message = document.getElementById("message");
const ordersBox = document.getElementById("myOrders");

let currentUser = null;

onAuthStateChanged(auth, async user => {
 if (!user) {
   document.getElementById("userEmail").textContent =
     "Please login first.";
   payButton.disabled = true;
   ordersBox.textContent = "Login required.";
   return;
 }

 currentUser = user;
 document.getElementById("userEmail").textContent = user.email;
 await loadOrders();
});

payButton.addEventListener("click", async () => {
 if (!currentUser) {
   message.textContent = "Please login first.";
   return;
 }

 const selectedService = service.value;
 const rupees = Number(amount.value);
 const description = details.value.trim();

 if (!selectedService || !Number.isFinite(rupees) ||
     rupees <= 0 || !Number.isInteger(rupees)) {
   message.textContent = "Please select a service and enter a valid whole-rupee amount.";
   return;
 }

 if (!description) {
   message.textContent = "Please enter service details.";
   return;
 }

 payButton.disabled = true;
 message.textContent = "Creating order...";

 try {
   const orderRef = push(
     ref(db, `serviceOrders/${currentUser.uid}`)
   );

   await set(orderRef, {
     uid: currentUser.uid,
     email: currentUser.email || "",
     service: selectedService,
     amount: rupees,
     details: description,
     status: "pending",
     paymentMode: "Cryptocurrency",
     createdAt: Date.now()
   });

   message.textContent =
     "Demo order created. No money was charged.";

   service.value = "";
   amount.value = "";
   details.value = "";

   await loadOrders();
 } catch (error) {
   message.textContent = "Error: " + error.message;
 } finally {
   payButton.disabled = false;
 }
});

async function loadOrders() {
 if (!currentUser) return;

 ordersBox.textContent = "Loading...";

 try {
   const snapshot = await get(
     ref(db, `serviceOrders/${currentUser.uid}`)
   );

   ordersBox.innerHTML = "";

   if (!snapshot.exists()) {
     ordersBox.textContent = "No orders found.";
     return;
   }

   const orders = Object.entries(snapshot.val())
     .sort((a,b) => (b[1].createdAt || 0) -
                    (a[1].createdAt || 0));

   orders.forEach(([id, order]) => {
     const div = document.createElement("div");
     div.className = "order";

     const title = document.createElement("strong");
     title.textContent = order.service || "Service";

     const info = document.createElement("p");
     info.textContent =
       "Amount: ₹" + order.amount +
       " | Status: " + order.status;

     const orderId = document.createElement("small");
     orderId.textContent = "Order ID: " + id;

     div.append(title, info, orderId);
     ordersBox.appendChild(div);
   });
 } catch (error) {
   ordersBox.textContent = "Unable to load orders: " + error.message;
 }
}
