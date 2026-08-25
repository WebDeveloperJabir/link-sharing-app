let linkNumber = 0;
let generatedLinksPlace = document.getElementById("generated-link-place");
let saveButton = document.getElementById("save-button");
let linksTab = document.getElementById("links-tab");
let profileTab = document.getElementById("profile-tab");

function saveButtonHandler() {
    saveButton.disabled = linkNumber === 0 ? true : false;
}
saveButtonHandler();

generatedLinksPlace.addEventListener("click", (event) => {
    const box = event.target.closest(".link-box");
    if (!box) return;

    const list = box.querySelector(".options-list");
    const arrow = box.querySelector(".input-arrow-sign");
    const textDisplay = box.querySelector(".platform-display-inp");
    const linkImage = box.querySelector(".link-image");

    if (event.target.closest(".options-input") && !event.target.closest(".options-list")) {
        list.classList.toggle("active");
        arrow.classList.toggle("active");
        return;
    }

    const option = event.target.closest("li");
    if (option && list.contains(option)) {
        textDisplay.value = option.textContent.trim();
        linkImage.src = option.dataset.src;
        list.classList.remove("active");
        arrow.classList.remove("active");
    }
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".options-input")) {
        document
            .querySelectorAll(".options-list.active, .input-arrow-sign.active")
            .forEach((el) => {
                el.classList.remove("active");
            });
    }
});

function addNewLink() {
    linkNumber++;
    saveButtonHandler();

    const emptyState = generatedLinksPlace.querySelector(".without-link");
    if (emptyState) emptyState.style.display = "none";

    const template = document.getElementById("link-template");
    const clone = template.content.cloneNode(true);
    clone.querySelector(".link-number-text").textContent = `Link #${linkNumber}`;

    generatedLinksPlace.appendChild(clone);
}

// Save button functionality
function saveLinks() {
    saveButtonHandler();
    const allLinkBoxes = document.querySelectorAll(".link-box");
    const result = [];

    allLinkBoxes.forEach((box) => {
        const platform = box.querySelector(".toggle-dropdown p").textContent.trim();
        const url = box.querySelector(".input-field").value.trim();
        result.push({ platform, url });
    });

    console.log("Saved links:", result);
    alert("Links saved! Check the console.");
}
