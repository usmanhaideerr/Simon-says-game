let gameSeq = [];
let userSeq = [];
let btns = ["yellow", "red", "green", "blue"];
let started = false;
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress", () => {
  if (started == false) {
    console.log("gem");
    started = true;

    levelUp();
  }
});


function btnflash(btn) {
  btn.classList.add("flash");
  setTimeout(() => {
    btn.classList.remove("flash");
  }, 150);
}
function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `level ${level}`;

  let randIdx = Math.floor(Math.random() * btns.length);
  let randColor = btns[randIdx];
  let randBtns = document.querySelector(`.${randColor}`);
  gameSeq.push(randColor);
  console.log(gameSeq);
  btnflash(randBtns);
}

function checkAns(indx) {
  if (userSeq[indx] == gameSeq[indx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    h2.innerHTML = `Game over! your score was <b>${level}</b>  <br> Press any key to start again `;

    document.querySelector("body").style.background =
      "linear-gradient(145deg, #ef4444, #b91c1c)";
    setTimeout(() => {
      document.querySelector("body").style.background =
        "linear-gradient(135deg, #1f2933, #111827)";
    }, 150);
    highest1();
    reset();
  }
}

let highestScore = document.createElement("h3");
let curr = 0;

function highest1(){
    let stored = localStorage.getItem("highScore") || 0;
    if(level >stored)
    {
        localStorage.setItem("highScore",level);
        stored = level;
    }
     highestScore.innerHTML = `Your highest score is <b>${stored}</b>`;
  h2.appendChild(highestScore);
}


function btnpress() {
  let btn = this;
  btnflash(btn);
  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
  btn.addEventListener("click", btnpress);

}

function reset() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}
