"use strict";
// SUB-TASK 16 
// Create a small toast notification system: 
// show a message for 2 seconds, then auto-hide.
// Support multiple messages queue

const notifsDiv = document.querySelector("#notifs");
const pushBtn = document.querySelector("#push-notif");
const notifQueue = [];
const p = document.createElement("p")
notifsDiv.appendChild(p);

function displayNotification() {
    if (notifQueue.length === 0){
       return;
    }
        
    if (p.textContent !== "")
        return;

    p.textContent = notifQueue.shift();
    
    setTimeout(() => {
        p.textContent = "";
        displayNotification();
    }, 2000)
}

pushBtn.addEventListener("click", () => {
    const notifInput = document.getElementById("input-notif")
    notifQueue.push(notifInput.value);
    if (notifQueue.length === 1){
        displayNotification();
    }
    notifInput.value = "";
})


