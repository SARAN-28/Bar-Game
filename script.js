const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const area = document.getElementById("barArea");

let currentBar = null;
let maxBar = 7

function createBar() {

    currentBar = document.createElement("div");

    currentBar.style.width = "250px";
    currentBar.style.height = "68px";
    currentBar.style.background = "blue";

    currentBar.style.animationPlayState = "running";

    area.appendChild(currentBar);
}

startBtn.addEventListener("click", function () {

    if (!currentBar) {
        createBar();
    }
});

stopBtn.addEventListener("click", function () {

    if (!currentBar) return;

    currentBar.style.animationPlayState = "paused";

    let totalBars = area.children.length;

    if (totalBars === maxBar) {
        alert("Game Over")
        return
    }
    createBar();
});