const AuthScreen = document.getElementById("auth-screen");

const EmailForm = document.getElementById("auth-email-form");
const EmailButton = document.getElementById("auth-email-button");
const EmailInput = document.getElementById("auth-email-input");

const CodeForm = document.getElementById("auth-code-form");
const CodeButton = document.getElementById("auth-code-button");
const CodeInput = document.getElementById("auth-code-input");

EmailForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    CodeForm.classList.remove("hidden");
});

CodeForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    AuthScreen.remove();
    // ...:show()
});