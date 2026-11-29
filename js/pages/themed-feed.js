(async () => {
    const filters = {};
    filters.theme = getThemeFromURL();
    const articles = await getArticlesByFilters(filters);
    renderThemedArticles(articles);

    renderThemeBanner(filters.theme);
})();

function getThemeFromURL () {
    const params = new URLSearchParams(window.location.search);
    
    if (!params.has("theme")) {
        window.location.assign("/index.html");
    }

    return params.get("theme");
}

function renderThemedArticles(articles) {
    const Main = document.querySelector("main");

    articles.forEach((article) => {
        renderCard(article, CARD_TYPES.M, Main);
    });
}

async function renderThemeBanner(theme) {
    const themeBannerContent = await getThemeBannerContent(theme);

    if (themeBannerContent === undefined) {
        window.location.assign("/index.html");
    }

    const ThemeBanner = document.querySelector(".theme-banner");

    ThemeBanner.querySelector("h1").textContent = theme;
    ThemeBanner.querySelector("p").textContent = themeBannerContent.description;
    // ThemeBanner.style.backgroundImage = `url(${themeBannerContent.imagePath})`;
    ThemeBanner.style.backgroundImage = `url("/data/images/card-cover-placeholder.png")`;
}