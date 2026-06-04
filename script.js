const minutesDisplay = document.getElementById("minutes");
const secondsDisplay = document.getElementById("seconds");
const statusText = document.getElementById("status");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let time = 25 * 60;
let timer;
let running = false;

function updateDisplay() {

    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    minutesDisplay.textContent =
        String(minutes).padStart(2, "0");

    secondsDisplay.textContent =
        String(seconds).padStart(2, "0");
}

function startTimer() {

    if(running) return;

    running = true;

    timer = setInterval(() => {

        if(time > 0){

            time--;

            updateDisplay();

        } else {

            clearInterval(timer);

            alert("Pomodoro concluído! 🍅");

            running = false;
        }

    },1000);
}

function pauseTimer(){

    clearInterval(timer);

    running = false;
}

function resetTimer(){

    clearInterval(timer);

    running = false;

    time = 25 * 60;

    updateDisplay();
}

startBtn.addEventListener("click",startTimer);
pauseBtn.addEventListener("click",pauseTimer);
resetBtn.addEventListener("click",resetTimer);

updateDisplay();