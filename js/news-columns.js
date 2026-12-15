const CARD_TYPES = {
        S: "s", M: "m", L: "l"
}

function renderColumns (columns, hasMainColumn) {
    const Aside = document.querySelector("aside");
    const Main = document.querySelector("main");

    for (let id = 0; id < columns.AsideColumn.length; id++) {
        const article = columns.AsideColumn[id];
        renderCard(article, CARD_TYPES.S, Aside);
    }

    if (hasMainColumn) {
        for (let id = 0; id < columns.MainColumn.length; id++) {
            const article = columns.MainColumn[id];
            renderCard(article, CARD_TYPES.M, Main);
        }
    }
}

function prepareColumns (articles, hasMainColumn) {
    const FILLING_REQUIREMENTS = {
        "ASIDE_COLUMN": 12,
        "MAIN_COLUMN": hasMainColumn ? 9 : 0
    };
    const AsideColumn = [];
    const MainColumn = [];

    // Пока остаются нераспределённые новости,
    // И, пока не выполнятся условия по aside column
    // Или не выполнятся условия по main column, если hasMainColumn,
    // 
    // Сортировать новости по категориям

    for (let index = articles.length - 1; index >= 0
        && (AsideColumn.length < FILLING_REQUIREMENTS.ASIDE_COLUMN
        || MainColumn.length < FILLING_REQUIREMENTS.MAIN_COLUMN); index--
    ) {
        const article = articles[index];

        if (article.importance === CARD_TYPES.S && AsideColumn.length < FILLING_REQUIREMENTS.ASIDE_COLUMN) {
            AsideColumn.push(article);
        } else if (hasMainColumn && MainColumn.length < FILLING_REQUIREMENTS.MAIN_COLUMN) {
            MainColumn.push(article);
        }
    }

    // Если статей для aside column не хватило,
    // То заполнить свежими статьями без разбору

    if (AsideColumn.length < FILLING_REQUIREMENTS.ASIDE_COLUMN) {
        AsideColumn.length = 0;

        for (let index = articles.length - 1; index >= 0
            && AsideColumn.length < FILLING_REQUIREMENTS.ASIDE_COLUMN; index--) {
            const article = articles[index];
            AsideColumn.push(article);
        }
    }

    return {
        "AsideColumn": AsideColumn, 
        "MainColumn": MainColumn
    };
}

function getCardTemplate (cardType) {
    switch(cardType) {
        case CARD_TYPES.S:
        case CARD_TYPES.M:
        case CARD_TYPES.L:
            return document.getElementById(`article-card-${cardType}-template`)
        default:
            console.error(`Был получен неизвестный тип карточки: ${cardType}`);
    }
}

function renderCard(article, cardType, destination) {
    const ArticleCardTemplate = getCardTemplate(cardType);
    const Card = ArticleCardTemplate.content.cloneNode(true);

    if (cardType === CARD_TYPES.M) {
        Card.querySelector("img").setAttribute("src", article.coverImage.path);
        Card.querySelector("img").setAttribute("alt", article.coverImage.altText);
    }

    Card.querySelector("h3").textContent = article.heading;
    Card.querySelector("time").setAttribute("datetime", article.publicationDate);
    Card.querySelector("time").textContent = formatAge(article.publicationDate);
    Card.querySelector("a").setAttribute("href", `/article.html?id=${article.id}`);
    Card.querySelector("a").setAttribute("id", `article-id-${article.id}`);

    destination.append(Card);

    if (cardType === CARD_TYPES.L) {
        destination.querySelector(".card_l").style.backgroundImage = `url('${article.coverImage.path}')`;
    }
}

function formatAge(publicationDate) {
    const temporalDate = Temporal.ZonedDateTime.from(`${publicationDate}+03:00[Europe/Moscow]`);
    const age = temporalDate.since(Temporal.Now.zonedDateTimeISO(), {
        largestUnit: "years",
        smallestUnit: "minutes"
    });

    const relativeTo = temporalDate;

    if (Temporal.Duration.compare(Temporal.Duration.from({ minutes: 5 }), age, { relativeTo }) === -1) {
        return "только что";
    }

    // Relative Time Formatter
    const RTF = new Intl.RelativeTimeFormat("ru", {numeric: "auto"});
    const UNITS = ["years", "months", "days", "hours", "minutes"];

    for (const unit of UNITS) {
        if (age[unit] !== 0) {
            const roundedAge = age.round({
                largestUnit: unit,
                smallestUnit: unit,
                relativeTo
            });

            return RTF.format(roundedAge[unit], unit);
        }
    }
}

function formatDate(publicationDate) {
    const temporalDate = Temporal.ZonedDateTime.from(`${publicationDate}+03:00[Europe/Moscow]`);
    return temporalDate.toLocaleString("ru", {
        dateStyle: "long",
        timeStyle: "short"
    });
}