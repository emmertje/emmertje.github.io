const timerNames = {
    1: "Mindmap",
    2: "Storyboard",
    3: "Object Storytelling",
    4: "Affinity Diagram",
    5: "Forced Connections",
    6: "Reverse Brainstorming"
}

//time in minutes per method
const timerDurations = {
    1: 8,
    2: 15,
    3: 6,
    4: 7,
    5: 6,
    6: 12
}

//variables to control timer
let selectedTimer = null; //stores selected method
let timeLeft = 0; //stores remainin time
let interval = null; //stores time interval

//timer ending sound
let sound = new Audio('./universfield-new-notification-033-480571.mp3');
sound.preload = 'auto';

function playSound() {
    sound.currentTime = 0;
    sound.play();
}

//make audio work on phone, by unlocking it when pressing a timer
function unlockAudio() {
    sound.play().then(() => {
            sound.pause();
            sound.currentTime = 0;
        })      
}

// selects creativity method with matching timer
function selectTimer(number) {
    clearInterval(interval); 
    interval = null; //stop previous timer

    selectedTimer = number; //store selected method
    timeLeft = timerDurations[number] * 60; //convert minutes to seconds

//updates heading display above timer
    document.getElementById("timer-title").textContent =
        timerNames[number] + " timer " ;

    updateDisplay();
}


function updateDisplay() {

//calculates time left
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

//display time in 00:00 format 
    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function startTimer() {
    if (selectedTimer === null || interval !== null) return; //only one countdown running
    if (timeLeft <= 0) return; 

//activates audio when user presses start 
    unlockAudio();

//decreases time
    interval = setInterval(() => {
        timeLeft--;
        updateDisplay();

//countdown ends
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

    timeLeft = timerDurations[selectedTimer] * 60; //restore original time duration
    updateDisplay();
}