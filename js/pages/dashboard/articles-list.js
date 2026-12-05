const ArticlesListSection = document.getElementById("articles-list-screen");

async function renderArticlesListSection () {
    ArticlesListSection.childNodes.forEach((childNode) => {
        if (childNode.id !== "articles-screen-heading" || childNode.id !== "add-article-button") {
            childNode.remove();
        }
    })

    const articles = await getArticles();

    for (let id = articles.length - 1; id >= 0; id--) {
        renderDashBoardCard(articles[id])
    }

    showArticleOfTheDay();
}

async function showArticleOfTheDay() {
    const IdOfArticleOfTheDay = await getIdOfArticleOfTheDay();
    const ArticleOfTheDayCard = document.getElementById(`article-id-${IdOfArticleOfTheDay}`);

    ArticleOfTheDayCard.classList.add("first-by-order")
    ArticleOfTheDayCard.querySelector(".card__image").classList.add("highlighted");
    ArticleOfTheDayCard.querySelector(".card__bubble").classList.remove("hidden");
    ArticleOfTheDayCard.querySelector("#star-button").querySelector("img").setAttribute("src", "/data/images/icons/basil/solid/star.svg")
}

function renderDashBoardCard(article) {
    const ArticleCardTemplate = document.getElementById("article-card-dashboard-template");
    const Card = ArticleCardTemplate.content.cloneNode(true);

    Card.querySelector("img").setAttribute("src", article.coverImage.path);
    Card.querySelector("img").setAttribute("alt", article.coverImage.altText);

    Card.querySelector("h3").textContent = article.heading;
    Card.querySelector("time").setAttribute("datetime", article.publicationDate);
    Card.querySelector("time").textContent = formatAge(article.publicationDate);
    // Card.querySelector("a").setAttribute("href", `/article.html?id=${article.id}`);
    Card.querySelector("article").setAttribute("id", `article-id-${article.id}`);

    ArticlesListSection.append(Card);
}