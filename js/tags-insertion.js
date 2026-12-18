async function insertTags () {
    const tags = await getTags();

    const TagInput = document.getElementById("tags-input");
    const TagOptionTemplate = document.getElementById("option-template");
    
    for (let i = 0; i < tags.length; i++) {
        const tag = tags[i];

        const Option = TagOptionTemplate.content.cloneNode(true);

        Option.querySelector("input").setAttribute("value", tag);
        Option.querySelector("input").setAttribute("id", `tags-option-${i}`);
        Option.querySelector("input").setAttribute("name", `tags-option-${i}`);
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
}