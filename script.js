let secretNum = Math.floor(Math.random()*10)+1;
let attempts = 0;
let maxAttempts = 3;

function CheckGuess(){
    if(attempts < maxAttempts){
        let guess = parseInt(document.getElementById('guess').value);
        attempts++;

        if(isNaN(guess)){
            document.getElementById(`result`).innerText = "Invalid input. Please enter a number.";
        }else if(guess < secretNum){
            document.getElementById(`result`).innerText = "Too low! Try again.";
        }else if(guess > secretNum){
            document.getElementById(`result`).innerText = "Too high! Try again.";
        }else{
            document.getElementById(`result`).innerText = `Congratulation! You found the number in ${attempts} attempts.`;
            document.getElementById(`guess`).disabled = true;
            return;
        }

        document.getElementById(`attempts`).innerText = `Attempts: ${attempts}/${maxAttempts}`;
        document.getElementById(`guess`).value = "";
    }else{
        document.getElementById(`result`).innerText = `Game Over! The number was ${secretNum}.`;
        document.getElementById(`guess`).disabled = true
    }
}