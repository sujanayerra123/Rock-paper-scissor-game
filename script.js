let Allimg = document.querySelectorAll(".imgcontainer img");
console.log(Allimg);
let userChoice;
let compChoice;

let userScore = 0;
let compScore = 0;
let round = 0;
function compChoicefunc() {
  let arr = ["rock", "paper", "scissor"];
  let indexArr = Math.round(Math.random() * 2);
  compChoice = arr[indexArr];
  return compChoice;
}
Allimg.forEach((i) => {
  i.addEventListener("click", () => {
    userChoice = i.id;
    gameimplementation(userChoice);
  });
});
function gameimplementation(uchoice) {
     if (round >= 15) {
        return;
    }
  compChoice = compChoicefunc();
  document.getElementById("displaypara").style.visibility = "visible";
  document.getElementById("displaypara").innerHTML =
    `User Selected : ${userChoice} and Computer Selected ${compChoice}`;
  if (uchoice === compChoice) {
    document.getElementById("btn").innerHTML = "Game Draw !!";
  } else if (compChoice === "rock" && userChoice === "scissor") {
    btn.innerHTML = "Comp Won!!";
    compScore++;
    compscore.innerHTML = compScore;
  } else if (compChoice === "scissor" && userChoice === "rock") {
    btn.innerHTML = "User Won!!";
    userScore++;
    userscore.innerHTML = userScore;
  } else if (compChoice === "paper" && userChoice === "rock") {
    btn.innerHTML = "Compuet Won!!";
    compScore++;
    compscore.innerHTML = compScore;
  } else if (compChoice === "rock" && userChoice === "paper") {
    btn.innerHTML = "User Won!!";
    userScore++;
    userscore.innerHTML = userScore;
  } else if (compChoice === "scissor" && userChoice === "paper") {
    btn.innerHTML = "Compuet Won!!";
    compScore++;
    compscore.innerHTML = compScore;
  } else if (compChoice === "paper" && userChoice === "scissor") {
    btn.innerHTML = "User Won!!";
    userScore++;
    userscore.innerHTML = userScore;
  } else {
    btn.innerHTML = "Invalid !!";
  }
  round++;
  if (round === 15) {
    document.getElementById('hidden-div').style.visibility = "visible";
    if (userScore === compScore) {
      document.getElementById('hidden-div').innerHTML = "Game Draw !!";
    } else if (userScore >= compScore) {
      document.getElementById('hidden-div').innerHTML =
        "Game Winner is User !!";
    } else if (userScore <= compScore) {
      document.getElementById('hidden-div').innerHTML =
        "Game Winner is Computer !!";
    }
  }

}
