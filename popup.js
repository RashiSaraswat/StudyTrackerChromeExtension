const startTimer = document.getElementById("startTimer");
const stopTimer = document.getElementById("stopTimer");
const restartTimer=document.getElementById("restartTimer");
const timeDisplay = document.getElementById("time");

let seconds = 0;
let timerId = null;

startTimer.addEventListener("click", function () {

    if (timerId !== null) {
        return;
    }

    timerId = setInterval(function () {

        seconds++;

        let hours = Math.floor(seconds / 3600);
        let minutes = Math.floor((seconds % 3600) / 60);
        let remainingSeconds = seconds % 60;

        timeDisplay.textContent =
            String(hours).padStart(2, "0") + ":" +
            String(minutes).padStart(2, "0") + ":" +
            String(remainingSeconds).padStart(2, "0");

    }, 1000);


});

stopTimer.addEventListener("click", function () {

    clearInterval(timerId);
    timerId = null;

});

restartTimer.addEventListener("click",function (){
    clearInterval(timerId);
    timerId=null;
    seconds=0;
    timeDisplay.textContent="00:00:00";
})