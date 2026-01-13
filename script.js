
let xp = parseInt(localStorage.getItem("xp")) || 0;
let level = parseInt(localStorage.getItem("level")) || 1;
let notes = JSON.parse(localStorage.getItem("notes")) || [];
let totalFocusTime =
  parseInt(localStorage.getItem("focusTime")) || 0;

const focusTimeDisplay = document.getElementById("focusTime");
focusTimeDisplay.innerText = totalFocusTime + " min";

const notesContainer = document.getElementById("notesContainer");

const xpFill = document.getElementById("xpFill");
const levelTitle = document.getElementById("levelTitle");

const levelNames = [
  "Dreamer",
  "Focused Girl",
  "Locked In",
  "Main Character"
];
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}
function renderNotes() {
  notesContainer.innerHTML = "";

  notes.forEach((note, index) => {
    const noteDiv = document.createElement("div");
    noteDiv.className = "note " + note.color;
    if (note.completed) noteDiv.classList.add("completed");

    // checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = note.completed;
    checkbox.onclick = () => {
      note.completed = checkbox.checked;
      saveNotes();
      renderNotes();
    };

    // text
    const text = document.createElement("span");
    text.innerText = note.text;

    // timestamp
    const time = document.createElement("div");
    time.style.fontSize = "8px";
    time.style.marginTop = "4px";
    time.innerText = note.time;

    noteDiv.appendChild(checkbox);
    noteDiv.appendChild(text);
    noteDiv.appendChild(time);

    notesContainer.appendChild(noteDiv);
  });
}
renderNotes();

function updateXP() {
  const xpInLevel = xp % 100;
  xpFill.style.width = xpInLevel + "%";

  level = Math.floor(xp / 100) + 1;
  if (level > levelNames.length) level = levelNames.length;

  levelTitle.innerText = levelNames[level - 1];

  localStorage.setItem("xp", xp);
  localStorage.setItem("level", level);
}

updateXP();

let duration = 25 * 60; // 25 minutes in seconds
let remaining = duration;
let timerInterval = null;
let startTime = null;

const timeDisplay = document.getElementById("time");

function updateDisplay(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  timeDisplay.innerText =
    String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function startTimer() {
  if (timerInterval) return;

  startTime = Date.now() - (duration - remaining) * 1000;

  timerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    remaining = duration - elapsed;

    if (remaining <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      remaining = 0;
      xp += 20;
updateXP();
totalFocusTime += 25;
localStorage.setItem("focusTime", totalFocusTime);
focusTimeDisplay.innerText = totalFocusTime + " min";

xp += 20;
updateXP();
const descriptions = [
  "Keep dreaming 🌸",
  "Stay focused 💪",
  "Locked in mode 🔒",
  "Main Character energy ✨"
];

function updateXP() {
  const xpInLevel = xp % 100;
  xpFill.style.width = xpInLevel + "%";

  level = Math.floor(xp / 100) + 1;
  if (level > levelNames.length) level = levelNames.length;

  levelTitle.innerText = levelNames[level - 1];
  document.querySelector(".xp-description").innerText =
    descriptions[level - 1];

  localStorage.setItem("xp", xp);
  localStorage.setItem("level", level);
}

alert("🍅 Pomodoro complete! +20 XP");


    }

    updateDisplay(remaining);
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  remaining = duration;
  updateDisplay(remaining);
}

updateDisplay(remaining);


const colors = ["pink", "green", "blue", "yellow"];
const body = document.body;
const savedBg = localStorage.getItem("bg") || "pink";
body.classList.add("bg-" + savedBg);

let colorIndex = 0;

function addNote() {
  const input = document.getElementById("noteInput");
  const text = input.value.trim();
  if (text === "") return;

  const now = new Date();
  const time =
    now.getHours().toString().padStart(2, "0") +
    ":" +
    now.getMinutes().toString().padStart(2, "0");

  const note = {
    text,
    time,
    completed: false,
    color: colors[colorIndex]
  };

  colorIndex = (colorIndex + 1) % colors.length;

  notes.push(note);
  saveNotes();
  renderNotes();

  input.value = "";

  
  xp += 5;
  updateXP();
}

function setBg(theme) {
  body.className = "bg-" + theme;
  localStorage.setItem("bg", theme);
}



document.getElementById("noteInput").addEventListener("keydown", e => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    addNote();
  }
});
