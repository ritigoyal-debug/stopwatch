let timer = null;
let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let running = false;

function updateDisplay() {

    let h = String(hours).padStart(2,'0');
    let m = String(minutes).padStart(2,'0');
    let s = String(seconds).padStart(2,'0');
    let ms = String(milliseconds).padStart(2,'0');

    document.getElementById("display").innerHTML =
    `${h}:${m}:${s}:${ms}`;
}

function startWatch(){

    if(running) return;

    running = true;

    timer = setInterval(function(){

        milliseconds++;

        if(milliseconds==100){
            milliseconds=0;
            seconds++;
        }

        if(seconds==60){
            seconds=0;
            minutes++;
        }

        if(minutes==60){
            minutes=0;
            hours++;
        }

        updateDisplay();

    },10);
}

function stopWatch(){

    clearInterval(timer);
    running=false;

}

function resetWatch(){

    clearInterval(timer);

    running=false;

    hours=0;
    minutes=0;
    seconds=0;
    milliseconds=0;

    updateDisplay();

    document.getElementById("laps").innerHTML="";
}

function lapTime(){

    if(!running) return;

    let lap=document.createElement("li");

    lap.innerHTML=document.getElementById("display").innerHTML;

    document.getElementById("laps").appendChild(lap);

}