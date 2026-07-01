let score = [0, 0];
let isPlaying = true;
let currentPlayer = 1;

let diceBtn = document.querySelector("#diceBtn");
let diceNumber = document.querySelector("#diceNumber");
let player1Score = document.querySelector("#player1 .score");
let player2Score = document.querySelector("#player2 .score");
let diceImg = document.querySelector("#diceImg");
let resetBtn = document.querySelector("#reset");

function getdiceNumber() {
    return Math.floor(Math.random() * 6) + 1;
}

function togglePlayers() {
    currentPlayer = currentPlayer === 1 ? 2 : 1;
}

function resetGame() {
    score = [0, 0];
    currentPlayer = 1;
    isPlaying = true;

    player1Score.textContent = 0;
    player2Score.textContent = 0;

    diceNumber.textContent = "";
    diceImg.src = "diceImg/dice_1.png";
}

resetBtn.addEventListener("click", resetGame);

diceBtn.addEventListener("click", function () {
    if (!isPlaying) return;

    let n = getdiceNumber();

    
    diceImg.src = `diceImg/dice_${n}.png`;

    if (n !== 1) {
        if (currentPlayer === 1) {
            score[0] += n;
            player1Score.textContent = score[0];
        } else {
            score[1] += n;
            player2Score.textContent = score[1];
        }
    } else {
        togglePlayers();
    }

    if (score[0] >= 50 || score[1] >= 50) {
        isPlaying = false;

        let winner = score[0] >= 50 ? 1 : 2;
        diceNumber.textContent = `🎉 Player ${winner} Wins!`;

        setTimeout(() => {
            resetGame();
        }, 5000);
    }
});