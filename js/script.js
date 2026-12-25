```javascript
const form = document.getElementById("orderForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formMessage.textContent = "Заполните все поля!";
        return;
    }

    formMessage.textContent =
        "Спасибо, " + name + "! Заявка успешно проверена.";

    form.reset();
});
```