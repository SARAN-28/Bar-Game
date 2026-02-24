const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const area = document.getElementById("barArea");
const easyBtn = document.getElementById("easyBtn");
const hardBtn = document.getElementById("hardBtn");
const gameOverSound = new Audio("fireworks-show-rockets-exploding-gfx-sounds-3-3-00-14.mp3")
const dropSound = new Audio("Drop 3.mp3")

let bar = null;
let interval = null;

let left = 0;
let direction = 1;

let previousLeft = 0;
let previousWidth = 200;

let areaWidth = 600;
let barHeight = 50;

let speed = 5

easyBtn.addEventListener("click", function () {
    if (bar) return;
    speed = 5;
    easyBtn.classList.add("active");
    hardBtn.classList.remove("active");
});

hardBtn.addEventListener("click", function () {
    if (bar) return;
    speed = 10
    hardBtn.classList.add("active");
    easyBtn.classList.remove("active");
});

startBtn.addEventListener("click", function () {

    if (bar) return;

    createNewBar();
});

stopBtn.addEventListener("click", function () {

    if (!bar) return;

    clearInterval(interval);
    dropSound.currentTime = 0
    dropSound.play()

    let currentLeft = left;
    let currentWidth = previousWidth;

    if (area.children.length === 1) {
        previousLeft = currentLeft;
        createNewBar();
        return;
    }

    let overlap =
        Math.min(previousLeft + previousWidth, currentLeft + currentWidth) -
        Math.max(previousLeft, currentLeft);

    if (overlap <= 0) {
        alert("Game Over! You missed the box.");
        return;
    }

    let newLeft = Math.max(previousLeft, currentLeft);

    bar.style.width = overlap + "px";
    bar.style.left = newLeft + "px";

    previousLeft = newLeft;
    previousWidth = overlap;

    if (area.children.length === 10) {
        gameOverSound.play()

        confetti({
            particleCount: 600,
            spread: 200,
            origin: { y: 0.6 },
            colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00']
        });

        setTimeout(function () {
            alert("YOU WIN!");
        }, 4000)
        return;
    }

    createNewBar();
});

function createNewBar() {

    bar = document.createElement("div");
    bar.className = "bar";

    let height = area.children.length * barHeight;

    bar.style.bottom = height + "px";
    bar.style.width = previousWidth + "px";
    bar.style.left = previousLeft + "px";

    area.appendChild(bar);

    left = previousLeft;
    direction = 1;

    interval = setInterval(function () {

        left += speed * direction;

        if (left <= 0 || left + previousWidth >= areaWidth) {
            direction = direction * -1;
        }

        bar.style.left = left + "px";

    }, 20);
}