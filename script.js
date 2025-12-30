function diceGame() {
    const rand1 = Math.floor(Math.random() * 6) + 1;
    const rand2 = Math.floor(Math.random() * 6) + 1;

    const randImg1 = "images/dice" + rand1 + ".png";
    const randImg2 = "images/dice" + rand2 + ".png";

    document.querySelectorAll("img")[0].setAttribute("src", randImg1);
    document.querySelectorAll("img")[1].setAttribute("src", randImg2);


    if (rand1 > rand2) {
        document.getElementById("result-message").innerHTML = "☝️ Player 1 Wins!";
    }
    else if (rand2 > rand1) {
        document.getElementById("result-message").innerHTML = "✌️ Player 2 Wins!";
    }
    else {
        document.getElementById("result-message").innerHTML = "👌 It's a Draw!";
    }
}




const btnClick = document.querySelector("button");
btnClick.addEventListener("click", diceGame);