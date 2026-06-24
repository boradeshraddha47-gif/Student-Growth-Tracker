let profileName =
localStorage.getItem("profileName") ||
"Guest";
let level =
localStorage.getItem("level") ||
"Beginner 🌱";
let streak =
parseInt(localStorage.getItem("streak")) || 0;
let achievement =
localStorage.getItem("achievement") ||
"None 🎯";
let lastDate =
localStorage.getItem("lastDate");

let quotes = [
"Keep Learning 🚀",
"Success is coming 🔥",
"Never Give Up 💪",
"You Can Do It 🌟"
];
let dailyGoal = 5;
let xp =
parseInt(localStorage.getItem("xp")) || 0;
let savedTasks =
JSON.parse(localStorage.getItem("tasks")) || [];
let totalTasks = 0;
let completedTasks =
parseInt(localStorage.getItem("completedTasks")) || 0;

function addTask(){

let input =  
document.getElementById("taskInput");  

let task = input.value;  

if(task === ""){  
    return;  
}  

totalTasks++;  
savedTasks.push(task);

localStorage.setItem(
"tasks",
JSON.stringify(savedTasks)
);

let li =  
document.createElement("li");

li.innerHTML =
task +
" <button onclick='completeTask(this)'>Done</button>"
+
" <button onclick='deleteTask(this)'>Delete</button>";

document  
.getElementById("taskList")  
.appendChild(li);  

updateProgress();  

input.value = "";

}

function completeTask(button){

completedTasks++;  
localStorage.setItem(
"completedTasks",
completedTasks
);
xp += 10;
localStorage.setItem(
"xp",
xp
);
document.getElementById("xp")
.innerText =
"XP Points : " + xp + " ⭐";
let level = "Beginner 🌱";

if(xp >= 200){
level = "Master 👑";
}
else if(xp >= 100){
level = "Advanced 🔥";
}
else if(xp >= 50){
level = "Intermediate 🚀";
}
document.getElementById("level")
.innerText =
"Level : " + level;
localStorage.setItem(
"level",
level
);
button.parentElement.style.textDecoration =
"line-through";

button.disabled = true;  

updateProgress();

let achievement = "None 🎯";

if(completedTasks >= 50){
achievement = "👑 Productivity Queen";
}
else if(completedTasks >= 25){
achievement = "🥇 Study Champion";
}
else if(completedTasks >= 10){
achievement = "🥈 Consistent Learner";
}
else if(completedTasks >= 1){
achievement = "🥉 First Step";
}
if(completedTasks >= dailyGoal){

document.getElementById("goal")  
.innerText =  
"🎉 Daily Goal Completed!";

}
document.getElementById("achievement")
.innerText =
"Achievement : " + achievement;
localStorage.setItem(
"achievement",
achievement
);
document.getElementById("completedCount")
.innerText =
"Completed : " + completedTasks;
alert("🎉 Task Completed!");

}

function deleteTask(button){
let taskText =
button.parentElement.childNodes[0].textContent.trim();
console.log(taskText);

savedTasks =  
savedTasks.filter(  
task => task !== taskText  
);  

localStorage.setItem(  
"tasks",  
JSON.stringify(savedTasks)  
);

button.parentElement.remove();
totalTasks--;
updateProgress();
}
function saveProfile(){

let name =
document.getElementById("nameInput")
.value;

if(name === ""){
return;
}

profileName = name;

localStorage.setItem(
"profileName",
profileName
);

document.getElementById("profileName")
.innerText =
"👤 User : " + profileName;
}
function toggleDarkMode(){

document.body.classList.toggle(  
"dark-mode"  
);

}
function updateProgress(){

let percent = 0;  


if(totalTasks > 0){  
    percent = Math.round(  
    (completedTasks/totalTasks)*100  
    );  
    document.getElementById("taskCount")

.innerText =
"Total Tasks : " + totalTasks;
percent = Math.round(
(completedTasks/totalTasks)*100
);
}
if(percent > 100){
    percent = 100;
}

document  
.getElementById("progress")  
.innerText =  
"Progress : " + percent + "%";  

document  
.getElementById("progressBar")  
.style.width =  
percent + "%";  

let msg =  
document.getElementById("message");

if(percent == 100){
msg.innerText =
"Excellent! Goal Completed 🎉";
}
else if(percent >= 50){
msg.innerText =
"Great Progress 🔥";
}
else{
msg.innerText =
"Keep Going 🚀";
}
//msg.innerText =
//quotes[Math.floor(Math.random()*quotes.length)];
}
savedTasks.forEach(task => {

let li =
document.createElement("li");

li.innerHTML =
task +
" <button onclick='completeTask(this)'>Done</button>"
+
" <button onclick='deleteTask(this)'>Delete</button>";

document
.getElementById("taskList")
.appendChild(li);

totalTasks++;

});

updateProgress();
//let today = new Date();

//document.getElementById("date")
//.innerText =
//today.toDateString();
//setInterval(() => {

//document.getElementById("time")
//.innerText =
//new Date().toLocaleTimeString();

//},1000);
let today = new Date();

if(lastDate){

let last = new Date(lastDate);

let diff = Math.floor(
(today - last) /
(1000 * 60 * 60 * 24)
);

if(diff === 1){
    streak++;
}
else if(diff > 1){
    streak = 1;
}

}
else{
    streak = 1;
}

localStorage.setItem(
"streak",
streak
);

localStorage.setItem(
"lastDate",
today.toDateString()
);

document.getElementById("streak")
.innerText =
"Streak : " + streak + " Days 🔥";
document.getElementById("xp")
.innerText =
"XP Points : " + xp + " ⭐";
document.getElementById("level")
.innerText =
"Level : " + level;
document.getElementById("achievement")
.innerText =
"Achievement : " + achievement;
document.getElementById("completedCount")
.innerText =
"Completed : " + completedTasks;
document.getElementById("profileName")
.innerText =
"👤 User : " + profileName;
let currentDate = new Date();

document.getElementById("date").innerText =
"📅 " + currentDate.toDateString();

setInterval(() => {
document.getElementById("time").innerText =
"⏰ " + new Date().toLocaleTimeString();
},1000);
function resetData(){

localStorage.clear();

location.reload();
}


