const AddArticleButton = document.getElementById("add-article-button");

AddArticleButton.addEventListener("click", () => {
    // Переход в редактор статьи
    clearArticleProperties();
    ArticlesListSection.classList.add("hidden");
    EditorSection.classList.remove("hidden");
})

const ArticlesListSection = document.getElementById("articles-list-screen");

async function renderArticlesListSection () {
    // Удаление карточек
    for (const child of ArticlesListSection.children) {
        if (!child.classList.contains("keep-this")) {         
            child.remove();
        }
    }

    // Добавление карточек
    const articles = await getArticles();

    for (let id = articles.length - 1; id >= 0; id--) {
        renderDashBoardCard(articles[id])
    }

    // Добавление статьи дня
    const IdOfArticleOfTheDay = await getIdOfArticleOfTheDay();
    const ArticleOfTheDayCard = document.getElementById(`article-id-${IdOfArticleOfTheDay}`);
    showArticleOfTheDay(ArticleOfTheDayCard);
}

function showArticleOfTheDay(Card) {
    Card.classList.add("first-by-order");
    Card.querySelector(".card__image").classList.add("highlighted");
    Card.querySelector(".card__bubble").classList.remove("hidden");
    Card.querySelector(".button_star").querySelector("img").setAttribute("src", "/data/images/icons/basil/solid/star.svg")
}

function normaliseArticleOfTheDay(Card) {
    if (Card === null) { return; }

    Card.classList.remove("first-by-order");
    Card.querySelector(".card__image").classList.remove("highlighted");
    Card.querySelector(".card__bubble").classList.add("hidden");
    Card.querySelector(".button_star").querySelector("img").setAttribute("src", "/data/images/icons/basil/outline/star.svg")
}


function renderDashBoardCard(article) {
    const ArticleCardTemplate = document.getElementById("article-card-dashboard-template");
    const Card = ArticleCardTemplate.content.cloneNode(true);

    Card.querySelector("img").setAttribute("src", article.coverImage.path);
    Card.querySelector("img").setAttribute("alt", article.coverImage.altText);

    Card.querySelector("h3").textContent = article.heading;
    Card.querySelector("time").setAttribute("datetime", article.publicationDate);
    Card.querySelector("time").textContent = formatAge(article.publicationDate);
    Card.querySelector("article").setAttribute("id", `article-id-${article.id}`);

    ArticlesListSection.append(Card);
    makeButtonsWork(document.getElementById(`article-id-${article.id}`));
}

function makeButtonsWork (Card) {
    const StarButton = Card.querySelector(".button_star");
    StarButton.addEventListener("click", () => {
        if (!Card.classList.contains("first-by-order")) {
            const ArticleOfTheDayCard = document.querySelector(".first-by-order");
            normaliseArticleOfTheDay(ArticleOfTheDayCard);          
            showArticleOfTheDay(Card);
            document.getElementById("articles-screen-heading").scrollIntoView();
        } else {
            normaliseArticleOfTheDay(Card);
        }
    });

    const TrashButton = Card.querySelector(".button_trash");
    TrashButton.addEventListener("click", () => {
        showDeleteModal(Card);
    });

    const EditButton = Card.querySelector(".button_edit");
    EditButton.addEventListener("click", async () => {
        // Передача идентификатора статьи
        const id = extractNumber(Card.id);
        const params = new URLSearchParams();
        params.set("id", id);
        history.pushState(null, "", window.location.pathname + "?" + params.toString());

        // Переход в редактор статьи
        clearArticleProperties();
        await fillInArticleProperties(id);
        ArticlesListSection.classList.add("hidden");
        EditorSection.classList.remove("hidden");
    });
}

function showDeleteModal(Card) {
    const DeleteModal = document.getElementById("delete-modal");
    const CloseButton = document.getElementById("close-modal");
    const DeleteButton = document.getElementById("delete-modal-button");
    const CancelButton = document.getElementById("cancel-modal-button");

    let closeDeleteModal = () => DeleteModal.classList.add("hidden");

    DeleteModal.classList.remove("hidden");

    CloseButton.addEventListener("click", closeDeleteModal);
    CancelButton.addEventListener("click", closeDeleteModal);

    window.onclick = function (event) {
        if (event.target === DeleteModal) {
            closeDeleteModal();
        }
    }

    DeleteButton.addEventListener("click", () => {      
        deleteArticle(extractNumber(Card.id));
        Card.remove();
        closeDeleteModal();
    })
}

function extractNumber(str) {
    return Number(str.replace(/[^0-9]/g, ""));
}

function deleteArticle(id) {
    console.warn("Вызвана функция-заглушка.");
}