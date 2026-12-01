const timerDurations = {
    1: 1,
    2: 2,
    3: 3,
    4: 4,
    5: 5,
    6: 6
};

let selectedTimer = null;
let timeLeft = 0;
let interval = null;

function selectTimer(number) {
    clearInterval(interval);
    interval = null;

    selectedTimer = number;
    timeLeft = timerDurations[number] * 60;

    document.getElementById("timer-title").textContent =
        "Timer " + number;

    updateDisplay();
}

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function startTimer() {
    if (selectedTimer === null || interval !== null) return;
    if (timeLeft <= 0) return;

    interval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(interval);
            interval = null;
            alert("Timer finished!");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(interval);
    interval = null;
}

function resetTimer() {
    if (selectedTimer === null) return;

    clearInterval(interval);
    interval = null;

    timeLeft = timerDurations[selectedTimer] * 60;
    updateDisplay();
}