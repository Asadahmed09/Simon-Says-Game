let instructor = document.querySelector("h2");
let body = document.querySelector("body");
let buttons = document.querySelectorAll(".btn");
let colorNames = ['green','magentta','orange','blue'];
let level = 0;
let gameSequence = [];
let userSequence = [];
//where games starts
body.addEventListener("keypress", function (event) {
	levelUp();
});
function levelUp() {
  userSequence = [];
	instructor.innerText = "level" + " " + ++level;
  let randIndex = Math.floor(Math.random() * 4);
  let randColor = colorNames[randIndex];
  let randBtn = document.querySelector(`.${randColor}`);
  gameSequence.push(randColor);
  buttonFlash(randBtn);
}
function buttonFlash(btn){
  btn.classList.add("flash");
  setTimeout(function(){
    btn.classList.remove("flash");
  },200);
}
function btnpress(){
  let btn = this;
  buttonFlash(btn);
  userSequence.push(btn.classList[0]);
  checkAns(userSequence.length-1);
}
for(btn of buttons){
  btn.addEventListener("click",btnpress);
}
function checkAns(idx){
  if(userSequence[idx]===gameSequence[idx]){
    if(userSequence.length-1==gameSequence.length-1){
      setTimeout(levelUp, 1000);
    }
    
  }else{ 
    instructor.innerHTML = `Game Over ! Your score was <b>${level}</b> </br> Press any key to start again`;
    GameOver();
  }
}
function GameOver(){
  gameSequence = [];
  userSequence = [];
  level = 0;
  body.classList.add("red");
  setTimeout(function(){
    body.classList.remove("red");
  }, 150);
}