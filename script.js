let feedCount = 0;

let runtime = 0;

let schedules =
JSON.parse(
localStorage.getItem(
"schedules"
)
) || [];

let hopperLevel =
localStorage.getItem(
"hopperLevel"
) || 80;

renderSchedule();

updateHopper();

feedCountText();

document.getElementById(
"hopperInput"
).value = hopperLevel;

function updateDuration(){

document.getElementById(
"durationText"
).innerText =

document.getElementById(
"duration"
).value;

}

function feedNow(){

feedCount++;

runtime += parseInt(
document.getElementById(
"duration"
).value
);

feedCountText();

document.getElementById(
"lastFeed"
).innerText =

new Date()
.toLocaleString();

alert(
"Feeding Started"
);

}

function stopMotor(){

alert(
"Motor Stopped"
);

}

function emergencyStop(){

alert(
"EMERGENCY STOP"
);

}

function addSchedule(){

let value =
document.getElementById(
"scheduleInput"
).value;

if(!value)return;

schedules.push(
value
);

localStorage.setItem(

"schedules",

JSON.stringify(
schedules
)

);

renderSchedule();

}

function renderSchedule(){

let list =
document.getElementById(
"scheduleList"
);

list.innerHTML = "";

schedules.forEach(

(item,index)=>{

list.innerHTML +=

`
<li>

${item}

<button onclick=

"deleteSchedule(${index})"

>

X

</button>

</li>
`;

}

);

document.getElementById(

"scheduleCount"

).innerText =

schedules.length;

}

function deleteSchedule(index){

schedules.splice(

index,

1

);

localStorage.setItem(

"schedules",

JSON.stringify(

schedules

)

);

renderSchedule();

}

function previewHopper(){

hopperLevel =

document.getElementById(

"hopperInput"

).value;

updateHopper();

}

function saveHopper(){

localStorage.setItem(

"hopperLevel",

hopperLevel

);

updateHopper();

}

function updateHopper(){

document.getElementById(

"hopper"

).innerText =

hopperLevel + "%";

let bar =

document.getElementById(

"hopperBar"

);

bar.style.width =

hopperLevel + "%";

let warning =

document.getElementById(

"warning"

);

if(hopperLevel < 20){

bar.style.background =

"#ef4444";

warning.innerText =

"LOW FEED";

}

else if(

hopperLevel < 50

){

bar.style.background =

"#f59e0b";

warning.innerText =

"MEDIUM";

}

else{

bar.style.background =

"#22c55e";

warning.innerText =

"GOOD";

}

}

function feedCountText(){

document.getElementById(

"feedCount"

).innerText =

feedCount;

document.getElementById(

"runtime"

).innerText =

runtime;

}

function toggleOnline(){

let dot =

document.getElementById(

"dot"

);

let status =

document.getElementById(

"deviceStatus"

);

if(

status.innerText ===

"OFFLINE"

){

status.innerText =

"ONLINE";

dot.style.background =

"#22c55e";

}

else{

status.innerText =

"OFFLINE";

dot.style.background =

"red";

}

}

function resetStats(){

feedCount = 0;

runtime = 0;

feedCountText();

}

document.getElementById(

"autoMode"

).addEventListener(

"change",

function(){

document.getElementById(

"modeText"

).innerText =

this.checked ?

"AUTO"

:

"MANUAL";

}

);