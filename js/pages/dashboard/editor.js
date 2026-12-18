const EditorSection = document.getElementById("editor-screen");
const EditorForm = document.getElementById("editor-form");

EditorForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = new FormData (EditorForm);
    const article = parseFormData(data);

    if (getCurrentArticleId() >= 0) {
        // Изменение статьи
        await editArticle(getCurrentArticleId(), article)
    } else {
        // Публикация новой статьи
        await postArticle(article);
    }

    // Удаление из URL идентификатора статьи
    const params = new URLSearchParams();
    history.pushState(null, "", window.location.pathname);

    // Очистка полей формы
    EditorForm.reset();

    // Переход в экран списка статей
    renderArticlesListSection();
    EditorSection.classList.add("hidden");
    ArticlesListSection.classList.remove("hidden");
})

function getCurrentArticleId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

async function prepareEditorForEdition(id) {
    const article = await getArticle(id);

    EditorSection.querySelector(".screen__heading").textContent = "Изменение статьи";

    if (article.importance === "l") {
        document.getElementById("editor-isArticleOfTheDay-input").checked = true;
        document.getElementById("editor-importance-input").value = "m"
    }
}

function prepareEditorForCreation() {
    EditorSection.querySelector(".screen__heading").textContent = "Создание статьи";
}

function parseFormData (form) {
    console.warn("Вызвана функция-заглушка.");
}

async function postArticle (article) {
    console.warn("Вызвана функция-заглушка.");
}
async function editArticle (id, article) {
    console.warn("Вызвана функция-заглушка.");
}

(async () => {
    insertTags();
})();