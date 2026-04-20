const counterElement = document.getElementById("counter");

let count = 0;

const interval = setInterval(() => {
    count++;
    counterElement.textContent = count;

    if (count === 100) {
        clearInterval(interval);
    }
}, 1);