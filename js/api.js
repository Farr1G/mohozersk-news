async function getArticles () {
    try {
        const response = await fetch("/data/articles.json");
        const articles = await response.json();
        
        return articles;
    } catch (error) {
        console.error(error.message);
    }
}

async function getArticle (index) {
    try {
        const articles = await getArticles();
        const article = articles[index];
        
        return article;
    } catch (error) {
        console.error(error.message);
    }
}

async function getIdOfArticleOfTheDay() {
    try {
        const response = await fetch("/data/article-of-the-day.json");
        const parsedJSON = await response.json();

        return parsedJSON.id;
    } catch (error) {
        console.error(error.message);
    }
}

async function getArticleOfTheDay() {
    try {
        const id = await getIdOfArticleOfTheDay()
        const articleOfTheDay = await getArticle(id);

        return articleOfTheDay;
    } catch (error) {
        console.error(error.message);
    }
}

async function getArticlesByFilters(filters) {
    try {
        const articles = await getArticles();

        return articles.filter((article) => {
            const publicationDate = Temporal.PlainDate.from(`${article.publicationDate}`);

            if (filters.fromDate && Temporal.PlainDate.compare(publicationDate, filters.fromDate) < 0) {
                return false;
            }

            if (filters.untilDate && Temporal.PlainDate.compare(publicationDate, filters.untilDate) > 0) {
                return false;
            }

            if (filters.keywords && !checkForKeywordsIn(article, filters.keywords)) {
                return false;
            }

            if (filters.tags && !matchesAllTags(article, filters.tags)) {
                return false;
            }

            return true;
        });
    } catch (error) {
        console.error(error.message);
        return [];
    }
}

function matchesAllTags(article, tags) {
    return tags.every(tag => article.tags.includes(tag));
}

function checkForKeywordsIn(article, keywords) {
    const needle = keywords.toLowerCase();

    function contains (text) {
        return typeof(text) === "string" && text.toLowerCase().includes(needle);
    }

    if (contains(article.heading)) return true;
    if (contains(article.coverImage.altText)) return true;

    return article.content.some((element) => {
        if (typeof(element) === "string") return contains(element); 
        
        if (typeof(element) === "object") {
            switch (element.type) {
                case "image":
                    return contains(element.altText);
                case "subheading":
                    return contains(element.heading);
                case "warning":
                    return contains(element.heading) || contains(element.description);
            }
        }

        return false;
    });
}

async function getTags() {
    try {
        const response = await fetch("/data/tags.json");
        const parsedJSON = await response.json();      

        return parsedJSON;
    } catch (error) {
        console.error(error.message);
        return [];
    }
}

async function getTagId(tag) {
    try {
        const tags = await getTags();
        
        return tags.indexOf(tag);
    } catch (error) {
        console.error(error.message);
        return;
    }
}

async function getThemeBannerContent(theme) {
    try {
        const response = await fetch("/data/theme-banners.json");
        const parsedJSON = await response.json();
        const themeBannerContent = parsedJSON[theme];

        return themeBannerContent;
    } catch (error) {
        console.error(error.message);
        return;
    }
}