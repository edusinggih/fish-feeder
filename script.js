import { initializeApp }

from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {

getDatabase,
ref,
update,
onValue

}

from

"https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";


const firebaseConfig = {

apiKey: "ISI_DARI_FIREBASE",

authDomain: "fish-feeder-cd45e.firebaseapp.com",

databaseURL:
"https://fish-feeder-cd45e-default-rtdb.asia-southeast1.firebasedatabase.app",

projectId: "fish-feeder-cd45e",

storageBucket:
"fish-feeder-cd45e.firebasestorage.app",

messagingSenderId:
"833516184352",

appId:
"ISI_APPID_FIREBASE"

};

const app =
initializeApp(
firebaseConfig
);

const db =
getDatabase(
app
);




let totalFeedCount = 0;
let totalRuntime = 0;

let schedules =
JSON.parse(
localStorage.getItem(
"schedules"
)) || [];

let hopperLevel =
parseInt(
localStorage.getItem(
"hopperLevel"
)
) || 80;

let savedDuration =
localStorage.getItem(
"duration"
) || 3;


/* INIT */

document.getElementById(
"duration"
).value =
savedDuration;

document.getElementById(
"durationText"
).innerText =
savedDuration;

document.getElementById(
"hopperInput"
).value =
hopperLevel;

renderSchedule();

updateHopper();

updateStats();


/* DURATION */

function updateDuration(){

let val =

document.getElementById(
"duration"
).value;

document.getElementById(
"durationText"
).innerText =
val;

localStorage.setItem(
"duration",
val
);

}


/* FEED */

function feedNow(){

const duration =

parseInt(

document.getElementById(
"duration"
).value

);

update(

ref(db,"device"),

{

feed:true,

duration:duration,

portion:

document.getElementById(
"portion"
).value,

online:true

}

);

alert(
"Feed Command Sent"
);

}

if(
!confirm(
"Start feeding?"
)
)return;

const duration =

parseInt(
document.getElementById(
"duration"
).value
);

totalFeedCount++;

totalRuntime += duration;

document.getElementById(
"lastFeed"
).innerText =

new Date()
.toLocaleString();

updateStats();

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
"Emergency Stop Activated"
);

}


/* STATS */

function updateStats(){

document.getElementById(
"feedCount"
).innerText =

totalFeedCount;

document.getElementById(
"runtime"
).innerText =

totalRuntime;

}


/* SCHEDULE */

function addSchedule(){

let value =

document.getElementById(
"scheduleInput"
).value;

if(!value) return;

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

const list =

document.getElementById(
"scheduleList"
);

list.innerHTML="";

schedules.forEach(

(item,index)=>{

list.innerHTML +=

`

<li>

${item}

<button onclick=

"deleteSchedule(${index})"

>

Delete

</button>

</li>

`;

});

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


/* HOPPER */

function previewHopper(){

hopperLevel =

parseInt(

document.getElementById(
"hopperInput"
).value

);

updateHopper();

}

function saveHopper(){

localStorage.setItem(

"hopperLevel",

hopperLevel

);

}

function updateHopper(){

document.getElementById(
"hopper"
).innerText =

hopperLevel + "%";

const bar =

document.getElementById(
"hopperBar"
);

bar.style.width =

hopperLevel + "%";

const warning =

document.getElementById(
"warning"
);

if(hopperLevel < 20){

bar.style.background =
"#ef4444";

warning.innerHTML =
"⚠ LOW FEED";

}

else if(hopperLevel < 50){

bar.style.background =
"#f59e0b";

warning.innerHTML =
"MEDIUM";

}

else{

bar.style.background =
"#22c55e";

warning.innerHTML =
"GOOD";

}

}


/* DEVICE */

function toggleOnline(){

const status =

document.getElementById(
"deviceStatus"
);

const dot =

document.getElementById(
"dot"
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

totalFeedCount = 0;

totalRuntime = 0;

updateStats();

}


/* MODE */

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

onValue(

ref(db,"monitoring"),

(snapshot)=>{

const data =
snapshot.val();

if(!data)return;

document.getElementById(
"lastFeed"
).innerText =

data.lastFeed;

document.getElementById(
"runtime"
).innerText =

data.runtime;

hopperLevel =
data.hopper;

updateHopper();

}

);