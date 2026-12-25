(async () => {
    const articles = await getArticles();
    const columns = prepareColumns(articles, true);
    renderColumns(columns, true);

    const articleOfTheDay = await getArticleOfTheDay();
    
    if (!articleOfTheDay) {
        console.warn("Статья дня отсутствует");
        return;
    }

    const duplicateArticle = document.getElementById(`article-id-${articleOfTheDay.id}`);
    if (duplicateArticle) duplicateArticle.remove();

    const Main = document.querySelector("main");
    renderCard(articleOfTheDay, CARD_TYPES.L, Main);
})();