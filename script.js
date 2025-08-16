const cards = document.querySelectorAll('.flipcard');
const flip_num = document.getElementById('flip');
let timer = document.getElementById('timer');
let scores = document.getElementById('score');
let reset = document.getElementById('reset');
let timer_flag = false;
let seconds = 0;
let intervalid;
let flipCount = 0;
let lockMove = false;
let score = 0;
const fliparray = [];
const totalPair = 6;
let matchPair = 0;


cards.forEach(card => {
    card.addEventListener('click', function () {
        if (lockMove || fliparray.includes(card)) return;

        card.classList.add('is-flipped');
        fliparray.push(card);

        flipCount++;
        flip_num.innerText = `${flipCount}`

        if (!timer_flag) {
            timer_flag = true;
            intervalid = setInterval(updateTimer, 1000);
        }

        if (fliparray.length == 2) {
            lockMove = true;
            card.classList.add('is-flipped');
            if (fliparray[0].dataset.value === fliparray[1].dataset.value) {
                score++;
                matchPair++;
                scores.innerText = score;
                fliparray.length = 0;
                lockMove = false;
            }

            else {
                setTimeout(() => {
                    fliparray[0].classList.remove('is-flipped');
                    fliparray[1].classList.remove('is-flipped');
                    fliparray.length = 0;
                    lockMove = false;
                }, 1000);

            }

        }

        if (matchPair == totalPair) {
            clearInterval(intervalid);
            document.getElementById("popup").style.display = "flex";
        }

    });
});



//reset button logic
reset.addEventListener('click', function () {
    clearInterval(intervalid);
    timer_flag = false;
    seconds = 0;
    timer.innerText = "00:00";
    flipCount = 0;
    flip_num.innerText = "0";
    score = 0;
    scores.innerText = "0";


    cards.forEach(card => {
        card.classList.remove('is-flipped');
    });

    fliparray.length = 0;
    lockMove = false;
});

//Timer function
function updateTimer() {
    seconds++;
    let min = Math.floor(seconds / 60);
    let sec = seconds % 60;
    let formattedMin = min.toString().padStart(2, '0');
    let formattedSec = sec.toString().padStart(2, '0');
    timer.innerText = `${formattedMin}:${formattedSec}`;
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

function resetGame() {
    closePopup();
    reset.click();
}