let Board = document.getElementById("board");
let Moves = document.getElementById("moves");
let Timer = document.getElementById("timer");
let Restart = document.getElementById("restart");

let cards = [" 🥰"," 🥰", "😘", "😘", "🤗", "🤗", "😋", "😋", "☺️","☺️", "🤣","🤣","😎","😎","😭","😭"
      
];

let timer = 0;
let moves = 0;
let firstCard, secondCard;
let interval;
let lockBoard = false;  

//Shuffle cards 
const Shuffle = (cards) => {
    return cards.sort(() => Math.random() - 0.5);
}

//start game
const StartGame = () => {
    Board.innerHTML = "";
    moves = 0;
    timer = 0;
    Moves.textContent = "Moves : 0";
    Timer.textContent = "Time : 0s";
    clearInterval(interval);
    interval =setInterval(()=>{
        timer++;
        Timer.textContent=`Time : ${timer}s`;
    }, 1000);

    const shuffled=Shuffle([...cards]);
    shuffled.forEach(symbol => {
        let card =document.createElement("div");
        card.classList.add("card");
        card.dataset.symbol = symbol;
        card.addEventListener("click", FlipCard);
        Board.appendChild(card);
        
    });
}

//Flip card
function FlipCard() {
  if (lockBoard || this.classList.contains("flipped")) return;

  this.textContent = this.dataset.symbol;
  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
  } else {
    secondCard = this;
    moves++;
    Moves.textContent = `Moves: ${moves}`;
    checkMatch();
  }
}

//Check match

const checkMatch=()=>{
    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    resetTurn();
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.textContent = "";
      secondCard.textContent = "";
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetTurn();
    }, 800);
  }
}

// Reset turn
function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;

  // Win check
  if (document.querySelectorAll(".card.flipped").length === cards.length) {
    clearInterval(interval);
    setTimeout(() => alert(`🎉 You won in ${moves} moves and ${timer}s!`), 300);
  }
}

Restart.addEventListener("click", StartGame);
StartGame();