let boxes = document.querySelectorAll('.box');
let resetButton = document.querySelector('#reset-btn');
let newButton = document.querySelector('#new-game-btn'); 
let msgContainer = document.querySelector('.msg-container');
let msg = document.querySelector("#msg");

let turnO= true;

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener('click', () => {
       if(turnO){
        box.innerText = 'O';
        turnO = false;
       } else {
        box.innerText = 'X';
        turnO = true;
       }
       box.disabled = true;
       checkWinner();
    });
});

const disableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};

const enableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    });
};


const showWinner = (winner) => {
    msg.innerText = `Congratulations , Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const showDraw = () => {
    msg.innerText = "It's a Draw!";
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    let winnerFound = false;
    for(let pattern of winningPatterns){
    
        let pos0 = boxes[pattern[0]].innerText;
        let pos1 = boxes[pattern[1]].innerText;
        let pos2 = boxes[pattern[2]].innerText;

        if(pos0 !== '' && pos0 === pos1 && pos1 === pos2){
            if(pos0 === pos1 && pos1 === pos2){
                winnerFound = true;
                showWinner(pos0);
                return;
            }
        }
       
    }

     // Check for Draw
    let filledBoxes = 0;

    boxes.forEach((box) => {
        if (box.innerText !== "") {
            filledBoxes++;
        }
    });

    if (filledBoxes === 9 && !winnerFound) {
        showDraw();
    }
};


resetButton.addEventListener("click", resetGame);
newButton.addEventListener("click", resetGame);