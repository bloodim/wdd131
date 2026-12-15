const locks = document.querySelectorAll(".lock");
const modal = document.querySelector('dialog');
const closeModal = modal.querySelector('.close-viewer');
let clickedYellow = 0;
let clickedRed = 0;
let clickedBlue = 0;
let clickedGreen = 0;
let minusPoints = 0;
let redState = false;
let yellowState = false;
let greenState = false;
let blueState = false;


function finalScore() {
    // grabing each marked off square in a single row
    let red = document.querySelector(".red").querySelectorAll(".clicked");
    let yellow = document.querySelector(".yellow").querySelectorAll(".clicked");
    let green = document.querySelector(".green").querySelectorAll(".clicked");
    let blue = document.querySelector(".blue").querySelectorAll(".clicked");
    // let missed = document.querySelector(".fail").querySelectorAll()
    //add each rows final score
    return rowScore(red) + rowScore(yellow) + rowScore(green) + rowScore(blue) - minusPoints;
}

function rowScore(row) {
    // using a switch statement would probably have been better...
    if (row.length === 1) {
        return 1;
    }
    else if (row.length === 2) {
        return 3;
    }
    else if (row.length === 3) {
        return 6;
    }
    else if(row.length === 4) {
        return 10;
    }
    else if(row.length === 5) {
        return 15;
    }
    else if(row.length === 6) {
        return 21;
    }
    else if(row.length === 7) {
        return 28;
    }
    else if(row.length === 8) {
        return 36;
    }
    else if(row.length === 9) {
        return 45;
    }
    else if (row.length === 10) {
        return 55;
    }
    else if (row.length === 11) {
        return 66;
    }
    else if(row.length === 12) {
        return 78;
    }
    else {
        return 0;
    }
           
}

function rowLock(color, lockId) {
        let lock = document.getElementById(lockId);
        lock.addEventListener("click", e => {
            let x = document.querySelector("." + color).querySelectorAll(".clicked");
            if(x.length >= 5) {
                // lock.classList.add("locked")
                if(color === "yellow") {
                    lock.style.backgroundColor = "rgb(241, 233, 0)";
                    yellowState = true;
                }
                else {
                    lock.style.backgroundColor = color;
                    if(color === "red") {
                        redState = true;
                    }
                    else if(color === "green"){
                        greenState = true;
                    }
                    else if(color === "blue") {
                        blueState = true;
                    }
                
                }
                

            }
        })
}


function failed() {
    const lives = document.querySelectorAll(".fail");
    lives.forEach((failed) => {
        failed.addEventListener("click", e => {
            if(failed.innerHTML != 'X') {
                failed.innerHTML = `X`;
                minusPoints += 5;
            }
        })
    });
}

function eventListonerButtons() {
    const buttons = document.querySelectorAll(".number");
    let i = 0;

    buttons.forEach((button) => {
        button.index = i;
        button.addEventListener("click", (event) => {
   
                if(rules(button) == true) {
                    crossedOff(event.target);
                    console.log("clicked")
                }
                else {
                    console.log("already clicked");
                    // button.querySelector(".clicked").outerHTML = "";
                }

        });
        i++;
    });

}

function crossedOff(button) {
    button.innerHTML += `<p class="clicked">X</p>`;
  
}

function rules(button) {    
    let trial = false;
    if(button.index > -1 && button.index < 11) {
        let currentAttempt = button.index;
     
        if(redState === false) {
            if(clickedRed > 0) {
                    if (currentAttempt > clickedRed) {
                        clickedRed = currentAttempt;
                        trial = true;          
                    }
                    else {
                        trial = false;
                    }
            }
            else {
                clickedRed = button.index;
                trial = true;
            }
        }
   
        
    }
    else if(button.index > 10 && button.index < 22) {
        let currentAttempt = button.index;
        if(yellowState === false) {
            if(clickedYellow > 0) {
                        if (currentAttempt > clickedYellow) {
                            clickedYellow = currentAttempt;
                            trial = true;           
                        }
                        else {
                            trial = false;
                        }
                }
                else {
                    clickedYellow = button.index;
                    trial = true;
                }
        }
        
    }
    else if(button.index > 21 && button.index < 33) {
        let currentAttempt = button.index;
        if(greenState === false) {
            if(clickedGreen > 0) {
                    if (currentAttempt > clickedGreen) {
                        clickedGreen = currentAttempt;
                        trial = true;
            
                    }
                    else {
                        trial = false;
                    }
            }
            else {
                clickedGreen = button.index;
                trial = true;
            }
        } 
        
    }
    else if(button.index > 32 && button.index < 44) {
        let currentAttempt = button.index;
        if(blueState === false) {
            if(clickedBlue > 0) {
                if (currentAttempt > clickedBlue) {
                    clickedBlue = currentAttempt;
                    trial = true;
        
                }
                else {
                    trial = false;
                }
            }
            else {
                clickedBlue = button.index;
                trial = true;
            
            }
        }
       
        
    }
    return trial;
    
}

eventListonerButtons();
failed();
rowLock("red", "redLock");
rowLock("green", "greenLock");
rowLock("blue", "blueLock");
rowLock("yellow", "yellowLock");

const original = document.querySelector(".sheet").innerHTML;
const originalPoints = document.querySelector("#failings").innerHTML;

document.querySelector("#reset").addEventListener("click", (event) => { 
    alert("You are about to reset the game!");
    document.querySelector(".sheet").innerHTML = original;
    document.querySelector("#failings").innerHTML = originalPoints;
    eventListonerButtons();
    failed();
    clickedYellow = 0;
    clickedRed = 0;
    clickedBlue = 0;
    clickedGreen = 0;
    minusPoints = 0;
    redState = false;
    yellowState = false;
    greenState = false;
    blueState = false;
    rowLock("red", "redLock");
    rowLock("green", "greenLock");
    rowLock("blue", "blueLock");
    rowLock("yellow", "yellowLock");

});

document.querySelector("#scoring").addEventListener("click", (event) => {
    console.log(finalScore());
    let score = finalScore();
    console.log(score);
    if(score === 0) {
        alert("Start the game by clicking boxes.")
    }
    else {
        alert(finalScore());
    }
  
});

document.querySelector("#scoreKey").addEventListener('click', e => {
    modal.showModal();
});


closeModal.addEventListener('click', () => {
    modal.close();
});

modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.close();
    }
});