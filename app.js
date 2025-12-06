// ----------------------------
// DATA MAPS
// ----------------------------
const colorMeaning = {
    green: "Safe",
    yellow: "Warning",
    blue: "Info",
    purple: "Medium",
    orange: "Emergency"
};

const glowColors = {
    green: "#00ff88",
    yellow: "#ffeb3b",
    blue: "#2196f3",
    purple: "#b388ff",
    orange: "#ff5722"
};

// ----------------------------
// SAVE HISTORY TO DASHBOARD
// ----------------------------
function addToHistory(type, value) {
    const box = document.getElementById("historyList");
    const time = new Date().toLocaleTimeString();

    const color = glowColors[value] || "#888";

    const item = document.createElement("div");
    item.className = "history-item";
    item.style.borderLeftColor = color;

    item.innerHTML =
        `<strong>${type}: ${value}</strong><br><small>${time}</small>`;

    box.prepend(item);
}

// ----------------------------
// SEND COLOR SIGNAL
// ----------------------------
function sendSignal(color) {
    const status = document.getElementById("statusBox");
    const eye = document.querySelector(".eye-border");

    status.style.opacity = "0";

    setTimeout(() => {
        status.innerHTML = "Sending...";
        status.style.opacity = "1";
    }, 20);

    document.body.className = "glow-" + color;

    eye.style.boxShadow =
        `0 0 45px ${glowColors[color]} inset, 0 0 20px ${glowColors[color]}`;

    setTimeout(() => {
        status.innerHTML = colorMeaning[color];
        addToHistory("Signal", colorMeaning[color]);
    }, 200);
}

// ----------------------------
// WHISPER TOGGLE
// ----------------------------
function toggleWhisper() {
    document.getElementById("whisper-popup").classList.toggle("show-popup");
}

// ----------------------------
// SEND WHISPER
// ----------------------------
function sendWhisper(text) {
    const status = document.getElementById("statusBox");

    status.style.opacity = "0";
    setTimeout(() => {
        status.innerHTML = "Whisper: " + text;
        status.style.opacity = "1";
        addToHistory("Whisper", text);
    }, 20);

    toggleWhisper();
}

// ----------------------------
// SOS BUTTON
// ----------------------------
function holdPanic() {
    document.querySelector(".sos-btn").innerHTML = "Sending SOS...";
}
function releasePanic() {
    document.querySelector(".sos-btn").innerHTML = "🚨 Hold to Send SOS";
}

// ----------------------------
// PANELS
// ----------------------------
function openPanel(id) {
    closePanels();
    document.getElementById(id + "Panel").classList.add("panel-open");
}

function closePanels() {
    document.querySelectorAll(".panel").forEach(panel => {
        panel.classList.remove("panel-open");
    });
}