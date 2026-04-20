const input = document.getElementById("inputText");
const button = document.getElementById("btn");
const result = document.getElementById("result");

const extractNumbers = (str) => {
    const matches = str.match(/\d/g);
    return matches ? matches.map(Number) : [];
};

button.addEventListener("click", () => {
    const numbers = extractNumbers(input.value);
    result.textContent = "Результат: " + numbers.join(", ");
});