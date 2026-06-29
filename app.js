let boxes = document.querySelectorAll(".box");

let turn0 = true;

let resetbtn = document.querySelector("#resetbtn");

let msg = document.querySelector("#message");

let msgContainer = document.querySelector(".msg-container");

let newGame = document.querySelector("#newgame");

let count = 0;

const winPatterns = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal
  [2, 4, 6], // diagonal
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0) {
      box.innerText = "O";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;
    winFun();
  });
});

const disabledFun = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const winnerFun = (winner) => {
  console.log("winner is", winner);
  msgContainer.classList.remove("hide");
  msg.innerText = `Winner is ${winner}`;
  disabledFun();
};


const drawGame = () => {
  msgContainer.classList.remove("hide");
  msg.innerText = `GAME is draw`;
  disabledFun();
};

const resetFun = () => {
  turn0 = true;
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const newFun = () => {
  turn0 = true;
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
  msgContainer.classList.add("hide");
};

const winFun = () => {
  count=0;
  for (let patrn of winPatterns) {
    // console.log(boxes[patrn[0]].innerText,boxes[patrn[1]].innerText,boxes[patrn[2]].innerText);

    let post1 = boxes[patrn[0]].innerText;
    let post2 = boxes[patrn[1]].innerText;
    let post3 = boxes[patrn[2]].innerText;

    if (post1 != "" && post2 != "" && post3 != "") {
      count++;
      
      if (post1 == post2 && post2 == post3) {
        winnerFun(post1);
      }
      else
      {
        if(count === 8)
        {
        drawGame();
        }
      }
    }
  }
};

resetbtn.addEventListener("click", () => {
  resetFun();
});

newGame.addEventListener("click", () => {
  newFun();
});
