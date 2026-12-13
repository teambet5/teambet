console.log("TeamBet Website Connected!");

function showMessage(message) {
    alert(message);
}

function logoutUser() {
    if (confirm("Are you sure you want to logout?")) {
        if (window.firebaseAuth) {
            window.firebaseAuth.signOut();
        }
    }
}
