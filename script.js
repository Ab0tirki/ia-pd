/* script.js - Black & White Edition */
import { db, ref, get, child, onValue } from './app.js';

const sndScan = new Audio('https://www.soundjay.com/communication/sounds/digital-scanning-1.mp3');
const sndClick = new Audio('https://cdn.discordapp.com/attachments/1274361437992779829/1457288371842977885/button-clickchosic.com.mp3?ex=695b750e&is=695a238e&hm=30ae40e596159bda79e8c469c93ec42cb3a6c81fa3e9811f57baa1d35b830dc9&');

window.verifyUser = async function(badgeId, password) {
    const statusMsg = document.getElementById('scan-status');
    const dbRef = ref(db);
    
    try {
        const snapshot = await get(child(dbRef, `users/${badgeId}`));
        if (snapshot.exists() && snapshot.val().password === password) {
            localStorage.setItem('ia_user', JSON.stringify(snapshot.val()));
            statusMsg.innerHTML = "ACCESS GRANTED";
            statusMsg.style.color = "#fff";
            setTimeout(() => window.location.href = 'gate.html', 1000);
        } else {
            statusMsg.innerHTML = "ACCESS DENIED";
            statusMsg.style.color = "#ff0000";
            document.getElementById('fingerprint-scanner').classList.remove('scanning');
        }
    } catch (e) { console.error(e); }
};

window.startScanSound = () => { sndScan.loop = true; sndScan.play(); };
window.stopScanSound = () => { sndScan.pause(); sndScan.currentTime = 0; };

export function initNewsTicker() {
    const ticker = document.getElementById('news-content');
    if (ticker) {
        onValue(ref(db, 'system/news'), (snap) => {
            ticker.textContent = snap.val() || "SYSTEM STATUS: SECURE | INTERNAL AFFAIRS DIVISION";
        });
    }
}