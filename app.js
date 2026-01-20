let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#Reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-contaiiner");
let msg = document.querySelector("#msg");

// ------------ PLAYERS NAME FUNCTION ------------
let player1Name;
let player2Name;

const askNames = () => {
    player1Name = prompt("Enter 1st player name (for 0):");
    player2Name = prompt("Enter 2nd player name (for X):");

    if (!player1Name) player1Name = "Player 1";
    if (!player2Name) player2Name = "Player 2";
};

// First time jab game load ho tab naam puchna
window.onload = () => {
    askNames();
};


let turn0 = true;

const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];


// ------------ RESET ONLY BOARD ------------
const resetGame = () => {
    turn0 = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};


// ------------ NEW GAME WITH NEW NAMES ------------
const newFullGame = () => {
    askNames();      // new names popup
    resetGame();     // board reset
};


// ------------ ENABLE/DISABLE ------------
const disableBoxes = () => {
    boxes.forEach(box => box.disabled = true);
};

const enableBoxes = () => {
    boxes.forEach(box => {
        box.disabled = false;
        box.innerText = "";
    });
};


// ------------ SHOW WINNER ------------
const showWinner = (winner) => {
    let winnerName = winner === "0" ? player1Name : player2Name;
    msg.innerText = `Congratulations, Winner is ${winnerName}`;
    msgContainer.classList.remove("hide");
    disableBoxes();

    confetti({
        particleCount: 200,
        spread: 80,
        origin: { y: 0.6 }
    });
};
// ------------ SHOW DRAW ------------
const showDraw = () => {
    msg.innerText = "Match is Draw";
    msgContainer.classList.remove("hide");
    disableBoxes();
};


// ------------ CHECK WINNER ------------
const checkWinner = () => {
    for (let pattern of winpatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 && pos2 && pos3 && pos1 === pos2 && pos2 === pos3) {
            showWinner(pos1);
            return;
        }
    }

    // Check Draw
    let allFilled = [...boxes].every(box => box.innerText !== "");
    if (allFilled) showDraw();
};


// ------------ BOX CLICK EVENT ------------
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        box.innerText = turn0 ? "0" : "X";
        turn0 = !turn0;
        box.disabled = true;
        checkWinner();
    });
});


// ------------ BUTTON EVENTS ------------
resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", newFullGame);
