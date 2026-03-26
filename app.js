let gameSeq = [];
let userSeq = [];

let btns = ["red", "purple", "green", "yellow"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
  if (started == false) {
    started = true;
    console.log("game started  ");

    levelUp();
  }
});

function buttonFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250)
}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`; 

    let ranIndx = Math.floor(Math.random() * 3);
    let randomColor = btns[ranIndx];
    let randomBtn = document.querySelector(`.${randomColor}`)
    gameSeq.push(randomColor);
    console.log(gameSeq);
    buttonFlash(randomBtn);

}

function checkAns(idx) {

     if(userSeq[idx] === gameSeq[idx]){
         if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
         };
     } else {
         h2.innerHTML = `Game Over your score is <b>${level} <b/> <br> Press Any Key to Restart`;
         reset();
     }
     
}

function btnPress(){
    let btn = this;
    buttonFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);


    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress)
}


function reset(){
    started= false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}