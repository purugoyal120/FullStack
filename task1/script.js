
let secretNumber = Math.floor(Math.random() * 1000000) + 1;
let attempts = 7;
let score = 100;

console.log("===== NUMBER GUESSING GAME =====");
console.log("Guess a number between 1 and 1000000");
console.log("You have 7 attempts.");
console.log("Starting Score: " + score);

while (attempts > 0) {
    let guess = Number(prompt("Enter your guess:"));

    if (guess < 1 || guess > 1000000 || isNaN(guess)) {
        alert("Please enter a valid number between 1 and 1000000.");
        continue;
    }

    attempts--;

    if (guess === secretNumber) {
        alert("Congratulations! You guessed the correct number.");
        score = score + attempts * 10;
        break;
    } 
    else if (guess < secretNumber) {
        alert("Too low! Try a bigger number.");
    } 
    else {
        alert("Too high! Try a smaller number.");
    }

    score = score - 10;

    alert("Attempts left: " + attempts + "\nCurrent Score: " + score);
}

if (attempts === 0) {
    alert("Game Over! The correct number was " + secretNumber);
}

alert("Your Final Score: " + Math.max(0, score));
