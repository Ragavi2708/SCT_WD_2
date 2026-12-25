
let seconds = 0;
let timer;

function display() {
    let min = Math.floor(seconds / 60);
    let sec = seconds % 60;

    document.getElementById("time").innerHTML =
        String(min).padStart(2, "0") + ":" +
        String(sec).padStart(2, "0");
}

function start() {
    if (!timer) {
        timer = setInterval(function() {
            seconds++;
            display();
        }, 1000);
    }
}

function stop() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    stop();
    seconds = 0;
    display();
    document.getElementById("laps").innerHTML = "";
}

function lap() {
    let lapTime = document.getElementById("time").innerHTML;

    let p = document.createElement("p");
    p.innerHTML = "Lap: " + lapTime;

    document.getElementById("laps").appendChild(p);
}

