const EditorSection = document.getElementById("editor-screen");

// ВЫХОД ИЗ РЕДАКТОРА

const ExitButton = document.getElementById("editor-exit-button");
ExitButton.addEventListener("click", exitEditor);

// УПРАВЛЕНИЕ ФОРМОЙ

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

    exitEditor();
})

function exitEditor() {
    // Удаление из URL идентификатора статьи
    history.pushState(null, "", window.location.pathname);

    // Очистка полей формы
    EditorForm.reset();

    const LinkedArticlesContainer = document.getElementById("editor-linkedArticles-input");
    LinkedArticlesContainer.querySelectorAll(":scope > .checkbox-container").forEach(child => {
        child.classList.remove("first-by-order");
    })

    document.querySelectorAll(".image-input").forEach(ImageInput => {      
        resetImageInput(ImageInput);
    })

    // Переход в экран списка статей
    renderArticlesListSection();
    EditorSection.classList.add("hidden");
    ArticlesListSection.classList.remove("hidden");
}

function getCurrentArticleId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

async function prepareEditorForEdition(id) {
    const article = await getArticle(id);

    EditorSection.querySelector(".screen__heading").textContent = "Изменение статьи";

    // Заголовок статьи
    document.getElementById("editor-heading-input").value = article.heading;

    // Тип статьи
    const ImportanceOptions = document.getElementById("editor-importance-input").querySelectorAll("option");
    ImportanceOptions.forEach((ImportanceOption) => {
        ImportanceOption.selected = ImportanceOption.value === (article.importance === "l" ? "m" : article.importance);
    })

    if (article.importance === "l") {
        document.getElementById("editor-isArticleOfTheDay-input").checked = true;
    }

    // Теги
    article.tags.forEach(async (tag) => {
        const tagId = await getTagId(tag);       
        const tagOption = document.getElementById(`tags-option-${tagId}`);
        tagOption.checked = true;
        tagOption.closest(".checkbox-container").classList.add("first-by-order");
    })

    // Дата публикации
    document.getElementById("editor-publicationDate-input").value = article.publicationDate;

    // Обложка
    setImageInputFile(CoverImageInput, article.coverImage.path);

    // Альтернативный текст
    document.getElementById("editor-coverAlt-input").value = article.coverImage.altText;

    // Содержимое
    article.content.forEach(element => {
        if (typeof(element) === "string") {
            addParagraphToContainer(element);
            return;
        }

        if (typeof(element) === "object") {
            switch (element.type) {
                case "image":
                    addImageToContainer(element.path, element.altText);
                    return;

                case "subheading":
                    addSubheadingToContainer(element.heading);
                    return;

                case "warning":
                    addWarningToContainer(element.heading, element.description);
                    return;
            
                default:
                    console.error(`Было получено неизвестное содержимое статьи: тип "${typeof(element)}", "${element.type}"`, element);
                    return;;
            }
        }
    })

    // Связанные статьи
    if (article.linkedArticles) {
        article.linkedArticles.forEach((linkedArticleId) => {
            const linkedArticleOption = document.getElementById(`article-option-${linkedArticleId}`);
            linkedArticleOption.checked = true;
            linkedArticleOption.closest(".checkbox-container").classList.add("first-by-order");
        })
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

// ОБЛОЖКА
// https://dev.to/michaelburrows/preview-selected-image-in-a-input-type-file-using-javascript-k5j

// Смена состояния между пустым (false) и заполненным изображением (true)
function setImageInputState(ImageInput, hasImage) {
    const ResetButton = ImageInput.querySelector("#reset-image-button");
    const FakeButton = ImageInput.querySelector("#fake-load-button");


    ImageInput.querySelector(".image-input__placeholder").classList.toggle("hidden", hasImage);
    ImageInput.querySelector(".image-input__img").classList.toggle("hidden", !hasImage);
    ImageInput.querySelector(".image-input__preview").classList.toggle("image-input__preview_empty", !hasImage);
    ResetButton.classList.toggle("hidden", !hasImage);

    FakeButton.textContent = hasImage ? "Заменить файл" : "Выбрать файл";
    ImageInput.querySelector("#image-input-status").textContent = hasImage ? "Файл загружен" : "Файл не выбран";
};

async function setImageInputFile(ImageInput, filePath) {
    const ImagePreview = ImageInput.querySelector("#image-preview-image");
    ImagePreview.setAttribute("src", filePath);

    setImageInputState(ImageInput, true);

    pathParts = filePath.split("/");
    ImageInput.querySelector("#image-input-status").textContent = pathParts[pathParts.length - 1]; 
}

function resetImageInput(ImageInput) {
    const ImagePreview = ImageInput.querySelector("#image-preview-image");
    const FileInput = ImageInput.querySelector("#load-image-button");

    FileInput.value = "";
    ImagePreview.setAttribute("src", "");
    setImageInputState(ImageInput, false);
}

function makeImageInputWork(ImageInput) {
    const ImagePreview = ImageInput.querySelector("#image-preview-image");
    const FileInput = ImageInput.querySelector("#load-image-button");
    const ResetButton = ImageInput.querySelector("#reset-image-button");
    const FakeButton = ImageInput.querySelector("#fake-load-button");

    // Поведение псведо-кнопки загрузки
    FileInput.addEventListener("change", () => {
        const files = FileInput.files[0]; 

        if (!files) return;

        const fileReader = new FileReader();
        fileReader.readAsDataURL(files);
        fileReader.addEventListener("load", function () {
            ImagePreview.setAttribute("src", this.result);
            setImageInputState(ImageInput, true);     
            ImageInput.querySelector("#image-input-status").textContent = files.name; 
        });
    });
    
    // Кнопка сброса
    ResetButton.addEventListener("click", (event) => {
        event.stopPropagation();
        resetImageInput();
    });

    // Нажатие на превью позволяет загрузить изображение
    ImageInput.querySelector(".image-input__preview").addEventListener("click", () => {
        FileInput.click()
    });

    FakeButton.addEventListener("click", () => {
        FileInput.click()
    });
}

CoverImageInput = document.getElementById("cover-image-input");
makeImageInputWork(CoverImageInput);

// СВЯЗАННЫЕ СТАТЬИ

(async () => {
    const articles = await getArticles();

    const LinkedArticlesContainer = document.getElementById("editor-linkedArticles-input");
    const OptionTemplate = document.getElementById("option-template");

    for (let id = articles.length - 1; id >= 0; id--) {        
        const article = articles[id];

        const Option = OptionTemplate.content.cloneNode(true);

        Option.querySelector(".input__field").setAttribute("value", article.heading);
        Option.querySelector(".input__field").setAttribute("id", `article-option-${id}`);
        Option.querySelector(".input__field").setAttribute("name", `article-option-${id}`);
        Option.querySelector("label").textContent = article.heading;
        Option.querySelector("label").setAttribute("for", `article-option-${id}`)

        LinkedArticlesContainer.append(Option);

        LinkedArticlesContainer.querySelector(`#article-option-${id}`).addEventListener("change", (event) => {
            const CheckboxContainer = event.currentTarget.closest(".checkbox-container");           
            
            if (event.currentTarget.checked) {
                CheckboxContainer.classList.add("first-by-order");
            } else {
                CheckboxContainer.classList.remove("first-by-order");
            }
        })
    }

})();

// РЕДАКТОР СОДЕРЖИМОГО

const EditorContainer = document.querySelector(".editor__blocks");
const EditorPallete = document.querySelector(".editor-pallete");

const AddParagraphButton = document.getElementById("add-paragraph-button");
const AddSubheadingButton = document.getElementById("add-subheading-button");
const AddImageButton = document.getElementById("add-image-button");
const AddWarningButton = document.getElementById("add-warning-button");

AddParagraphButton.addEventListener("click", () => {addParagraphToContainer()});
AddSubheadingButton.addEventListener("click", () => {addSubheadingToContainer()});
AddImageButton.addEventListener("click", () => {addImageToContainer()});
AddWarningButton.addEventListener("click", () => {addWarningToContainer()});


function addParagraphToContainer(text) {
    const ParagraphTemplate = document.getElementById("editor-paragraph-template");
    const Paragraph = ParagraphTemplate.content.cloneNode(true);

    text = text || "";
    Paragraph.querySelector(".input__field").value = text;

    makeButtonsWorkIn(Paragraph.querySelector(".editor__block"));    
    
    EditorContainer.append(Paragraph);
}

function addSubheadingToContainer(text) {
    const SubheadingTemplate = document.getElementById("editor-subheading-template");
    const Subheading = SubheadingTemplate.content.cloneNode(true);

    text = text || "";
    Subheading.querySelector(".input__field").value = text;

    makeButtonsWorkIn(Subheading.querySelector(".editor__block"));    
    
    EditorContainer.append(Subheading);
}

function addImageToContainer(imagePath, altText) {
    const ImageTemplate = document.getElementById("editor-image-template");
    const Image = ImageTemplate.content.cloneNode(true);

    imagePath = imagePath || null;
    altText = altText || "";

    // Заполнение полей

    makeButtonsWorkIn(Image.querySelector(".editor__block"));    
    makeImageInputWork(Image.querySelector(".image-input"));

    if (imagePath) {
        setImageInputFile(Image.querySelector(".image-input"), imagePath);
    }

    Image.querySelector(".editor__altText").value = altText;
    
    EditorContainer.append(Image);
}

function addWarningToContainer(heading, description) {
    const WarningTemplate = document.getElementById("editor-warning-template");
    const Warning = WarningTemplate.content.cloneNode(true);

    heading = heading || "";
    description = description || "";

    // Заполнение полей
    Warning.querySelector(".editor__warning-heading").value = heading;
    Warning.querySelector(".editor__warning-description").value = description;

    makeButtonsWorkIn(Warning.querySelector(".editor__block"));    
    
    EditorContainer.append(Warning);
}

function makeButtonsWorkIn(Block) {
    Block.querySelector("#raise-block-button").addEventListener("click", () => {
        const PreviousBlock = Block.previousElementSibling;
        EditorContainer.insertBefore(Block, PreviousBlock);
    });

    Block.querySelector("#lower-block-button").addEventListener("click", () => {
        const NextBlock = Block.nextElementSibling;
        EditorContainer.insertBefore(NextBlock, Block);
    });

    Block.querySelector("#remove-block-button").addEventListener("click", () => {
        Block.remove();
    });
}