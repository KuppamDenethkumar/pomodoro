let focusTime = 25 * 60;
let breakTime = 5 * 60;

let time = focusTime;
let total = focusTime;

let running = false;
let isFocus = true;
let interval;

const timeEl = document.getElementById("time");
const progress = document.getElementById("progress");
const btn = document.getElementById("controlBtn");
const taskDisplay = document.getElementById("taskDisplay");

function updateUI() {
  let min = Math.floor(time / 60);
  let sec = time % 60;

  timeEl.innerText =
    `${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;

  let percent = time / total;
  progress.style.strokeDashoffset = 565 * (1 - percent);
}

function toggleTimer() {
  if (running) {
    clearInterval(interval);
    btn.innerText = "▶";
    running = false;
  } else {
    interval = setInterval(() => {
      time--;
      updateUI();

      if (time <= 0) {
        clearInterval(interval);
        running = false;

        if (isFocus) {
          switchMode(breakTime, false);
        } else {
          switchMode(focusTime, true);
        }
      }
    }, 1000);

    btn.innerText = "⏸";
    running = true;
  }
}

function switchMode(newTime, focusMode) {
  isFocus = focusMode;
  time = newTime;
  total = newTime;

  document.body.style.background =
    focusMode ? "#2b2d6e" : "#1f1f4d";

  updateUI();
}

function applySettings() {
  let task = document.getElementById("taskInput").value;
  let focus = document.getElementById("focusInput").value;
  let brk = document.getElementById("breakInput").value;

  if (task) taskDisplay.innerText = "Task: " + task;

  if (focus) {
    focusTime = focus * 60;
    time = focusTime;
    total = focusTime;
  }

  if (brk) {
    breakTime = brk * 60;
  }

  updateUI();
}

updateUI();