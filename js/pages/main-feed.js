(async () => {
    const articles = await getArticles();
    const columns = prepareColumns(articles, true);
    renderColumns(columns, true);

    const articleOfTheDay = await getArticleOfTheDay();
    document.getElementById(`article-id-${articleOfTheDay.id}`).remove();   
    const Main = document.querySelector("main");
    renderCard(articleOfTheDay, CARD_TYPES.L, Main);
})();