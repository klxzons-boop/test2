const startBtn = document.getElementById("start");

const fibonacciWithDelay = (a = 0, b = 1) => {
    if (a > 144) return; 

    console.log(a);

    setTimeout(() => {
        fibonacciWithDelay(b, a + b);
    }, 1000);
};

startBtn.addEventListener("click", () => {
    fibonacciWithDelay();
});