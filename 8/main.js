const users = [
  {
    login: "admin",
    role: "Администратор",
    email: "admin@gmail.com",
    image: ""
  },
  {
    login: "user",
    role: "Пользователь",
    email: "user@gmail.com",
    image: ""
  }
];

const input = document.getElementById("loginInput");
const button = document.getElementById("checkBtn");
const card = document.getElementById("userCard");
const message = document.getElementById("message");

button.addEventListener("click", () => {
    const value = input.value.trim();

    const user = users.find(u => u.login === value);

    card.innerHTML = "";
    message.textContent = "";

    if (user) {
        card.innerHTML = `
            <h2>${user.login}</h2>
            <p>Роль: ${user.role}</p>
            <p>Email: ${user.email}</p>
        `;
    } else {
        message.textContent = "Пользователь не найден";
    }
});