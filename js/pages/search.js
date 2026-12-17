// https://doka.guide/js/deal-with-forms/

const SearchForm = document.getElementById("search-form");

SearchForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    
    const data = new FormData (SearchForm);
    const filters = parseFormData(data);
    const articles = await getArticlesByFilters(filters);
    
    insertFiltersIntoURL(filters)
    showSearchResults(articles);
});

async function applyFiltersFromURL() {
    const filters = getFiltersFromURL();
    fillFormFromFilters(filters);

    articles = await getArticlesByFilters(filters);
    showSearchResults(articles)
}

function parseFormData(data) {
    return {
        "fromDate": data.get("from-date-input") ? Temporal.PlainDate.from(data.get("from-date-input")) : null,
        "untilDate": data.get("until-date-input") ? Temporal.PlainDate.from(data.get("until-date-input")) : null,
        "keywords": data.get("searchbar-input") !== "" ? data.get("searchbar-input") : null,
        "tags": data.get("tags-input") !== "По всем тегам" ? data.get("tags-input") : null
    };
}

function insertFiltersIntoURL(filters) {
    const params = new URLSearchParams();

    if (filters.fromDate) {
        params.set("from", filters.fromDate.toString());
    }

    if (filters.untilDate) {
        params.set("until", filters.untilDate.toString());
    }

    if (filters.keywords) {
        params.set("keywords", filters.keywords)
    }

    if (filters.tags) {
        filters.tags.forEach(tag => {
            params.set("tags", tag)
        })
    }
    
    history.pushState(null, "", window.location.pathname + "?" + params.toString());
}

function getFiltersFromURL() {
    const params = new URLSearchParams(window.location.search);

    return {
        "fromDate" : params.has("from") ? Temporal.PlainDate.from(params.get("from")) : null,
        "untilDate" : params.has("until") ? Temporal.PlainDate.from(params.get("until")) : null,
        "keywords": params.has("keywords") ? params.get("keywords") : null,
        "tags": params.has("tags") ? params.getAll("tags") : null
    }
}

function showSearchResults(articles) {
    const SearchResultsSection = document.querySelector(".search-results");
    const EmptyResultMessage = document.getElementById("empty-result");
    
    while (SearchResultsSection.lastElementChild) {
        SearchResultsSection.removeChild(SearchResultsSection.lastElementChild);
    }

    if (articles.length === 0) {
        EmptyResultMessage.classList.remove("hidden");
        return;
    }

    EmptyResultMessage.classList.add("hidden");

    for (let id = articles.length - 1; id >= 0; id--) {
        const article = articles[id]
        renderCard(article, CARD_TYPES.S, SearchResultsSection);
    }
}

function fillFormFromFilters(filters) { 
    document.getElementById("from-date-input").value = filters.fromDate ? filters.fromDate.toString() : "";
    document.getElementById("until-date-input").value = filters.untilDate ? filters.untilDate.toString() : "";
    document.getElementById("searchbar-input").value = filters.keywords ? filters.keywords : "";
    document.getElementById("tags-input").value = filters.tags ? filters.tags : "По всем темам";
}

// Вставка тем
(async () => {
    const tags = await getTags();

    const TagInput = document.getElementById("tags-input");
    const TagOptionTemplate = document.getElementById("option-template");
    
    for (let i = 0; i < tags.length; i++) {
        const tag = tags[i];

        const Option = TagOptionTemplate.content.cloneNode(true);

        Option.querySelector("input").setAttribute("value", tag);
        Option.querySelector("input").setAttribute("id", `tags-option-${i}`)
        Option.querySelector("label").textContent = tag;
        Option.querySelector("label").setAttribute("for", `tags-option-${i}`)

        TagInput.append(Option);

        document.getElementById(`tags-option-${i}`).addEventListener("change", (event) => {
            const CheckboxContainer = event.currentTarget.closest(".checkbox-container");
            
            if (event.currentTarget.checked) {
                CheckboxContainer.classList.add("first-by-order");
            } else {
                CheckboxContainer.classList.remove("first-by-order");
            }
        })
    }

    applyFiltersFromURL();
})();