let startTime = new Date().getTime();

function checkSpeed(){

let endTime = new Date().getTime();

let time = (endTime-startTime) / 1000;

let words = document.getElementById("input").value.split(" ").length;

let speed = Math.round((words / time) * 60);

document.getElementById("result").innerHTML = 
"Your speed is " + speed + " WPM";
}


