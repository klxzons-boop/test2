const button = document.getElementById("getData");

const fetchProducts = async () => {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();

        data.forEach(product => {
            console.log(product.title);
        });

    } catch (error) {
        console.error("Ошибка при запросе:", error);
    }
};

button.addEventListener("click", fetchProducts);