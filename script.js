// DIGITAL CLOCK

function updateClock() {

    let now = new Date();

    let h = String(now.getHours()).padStart(2,'0');
    let m = String(now.getMinutes()).padStart(2,'0');
    let s = String(now.getSeconds()).padStart(2,'0');

    document.getElementById("clock").innerHTML =
    `${h}:${m}:${s}`;
}

setInterval(updateClock,1000);
updateClock();


// STOPWATCH WITH MILLISECONDS

let timer;
let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;
let running = false;

function updateDisplay(){

    document.getElementById("display").innerHTML =
    `${String(hours).padStart(2,'0')} :
     ${String(minutes).padStart(2,'0')} :
     ${String(seconds).padStart(2,'0')} :
     ${String(milliseconds).padStart(2,'0')}`;
}

function startStopwatch(){

    if(!running){

        running = true;

        timer = setInterval(()=>{

            milliseconds++;

            if(milliseconds === 100){
                milliseconds = 0;
                seconds++;
            }

            if(seconds === 60){
                seconds = 0;
                minutes++;
            }

            if(minutes === 60){
                minutes = 0;
                hours++;
            }

            updateDisplay();

        },10);
    }
}

function pauseStopwatch(){
    running = false;
    clearInterval(timer);
}

function resetStopwatch(){

    running = false;
    clearInterval(timer);

    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();
}

updateDisplay();