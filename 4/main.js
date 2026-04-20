const container = document.getElementById("buttons");

container.addEventListener("click", function(event) {
    if (event.target.tagName === "BUTTON") {
        const color = event.target.textContent;
        document.body.style.backgroundColor = color;
    }
});