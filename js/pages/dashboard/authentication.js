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
    sendCodeToEmail(EmailInput.value);
});

CodeForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!isCodeCorrectForThisEmail(CodeInput.value, EmailInput.value)) {
        CodeInput.classList.add("input__field_invalid");
        return;
    }

    const UltimateExitButtonTemplate = document.getElementById("ultimate-exit-button-template");
    const UltimateExitButton = UltimateExitButtonTemplate.content.cloneNode(true);
    const Header = document.querySelector("header");

    Header.querySelector("search").remove();
    Header.append(UltimateExitButton);


    const ArticlesListSection = document.getElementById("articles-list-screen");
    renderArticlesListSection();
    
    AuthScreen.remove();
    ArticlesListSection.classList.remove("hidden");
});

CodeInput.addEventListener("input", () => {
    CodeInput.classList.remove("input__field_invalid");
})

function sendCodeToEmail(emailAdress) {
    console.warn("Вызвана функция-заглушка.");
}

function isCodeCorrectForThisEmail(code, emailAdress) {
    console.warn("Вызвана функция-заглушка.");
    return true;
}