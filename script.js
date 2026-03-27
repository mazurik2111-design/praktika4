const text = document.getElementById("text");
let hidden = false;

document.getElementById("colorBtn").addEventListener("click", () => {
    text.style.color = text.style.color === "red" ? "black" : "red";
});

document.getElementById("fontBtn").addEventListener("click", () => {
    let size = parseInt(window.getComputedStyle(text).fontSize);
    text.style.fontSize = (size + 5) + "px";
});

document.getElementById("bgBtn").addEventListener("click", () => {
    text.style.backgroundColor =
        text.style.backgroundColor === "yellow" ? "transparent" : "yellow";
});

document.getElementById("toggleBtn").addEventListener("click", () => {
    hidden = !hidden;
    text.style.display = hidden ? "none" : "block";
});

document.getElementById("resetBtn").addEventListener("click", () => {
    text.style = "";
    document.body.style = "";
});


// =====================
// ТАЙМЕР
// =====================

let time = 0;
let timer = null;

const display = document.getElementById("display");
const input = document.getElementById("timeInput");


// input
input.addEventListener("input", () => {
    if (input.value < 0) {
        input.value = "";
    }
    display.textContent = input.value || 0;
});

// change
input.addEventListener("change", () => {
    if (input.value === "") {
        alert("Введи число");
    }
});

// keydown
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") start();
    if (e.key === " ") pause();
});

function start() {
    if (!input.value || input.value <= 0) {
        alert("Неправильне число");
        return;
    }

    time = parseInt(input.value);

    if (timer) return;

    display.textContent = time;

    timer = setInterval(() => {
        time--;
        display.textContent = time;

        if (time <= 0) {
            clearInterval(timer);
            timer = null;
            alert("Кінець");
        }
    }, 1000);
}

function pause() {
    clearInterval(timer);
    timer = null;
}


// кнопки
document.getElementById("startBtn").addEventListener("click", start);
document.getElementById("pauseBtn").addEventListener("click", pause);

document.getElementById("addBtn").addEventListener("click", () => {
    time += 10;
    display.textContent = time;
});

document.getElementById("minusBtn").addEventListener("click", () => {
    if (time > 10) {
        time -= 10;
        display.textContent = time;
    }
});