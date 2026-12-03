const timerDurations = {
    1: 8,
    2: 15,
    3: 0.1,
    4: 7,
    5: 6,
    6: 12
};

const timerNames = {
    1: "Mindmap",
    2: "Storyboard",
    3: "Object Storytelling",
    4: "Affinity Diagram",
    5: "Forced Connections",
    6: "Reverse Brainstorming"
};

let selectedTimer = null;
let timeLeft = 0;
let interval = null;

let sound = new Audio('./universfield-new-notification-033-480571.mp3');

sound.preload = 'auto';

function playSound() {
    sound.currentTime = 0;
}

function unlockAudio() {
    sound.play()
        .then(() => {
            sound.pause();
            sound.currentTime = 0;
        })
        
}

function playSound() {
    sound.play()   
}

function selectTimer(number) {
    clearInterval(interval);
    interval = null;

    selectedTimer = number;
    timeLeft = timerDurations[number] * 60;

    document.getElementById("timer-title").textContent =
        timerNames[number] + " timer " ;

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

    unlockAudio();
    interval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(interval);
            interval = null;
            playSound ();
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