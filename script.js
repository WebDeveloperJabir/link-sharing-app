let linkNumber = 0;
let generatedLinksPlace = document.getElementById("generated-link-place");
let saveButton = document.getElementById("save-button");
let linksTab = document.getElementById("links-tab");
let profileTab = document.getElementById("profile-tab");
let linkPlace = document.getElementById("link-place");
let profilePlace = document.getElementById("profile-place");
let profileError = document.getElementById("profileError");
let profileImageUpload = document.getElementById("profile-image-upload");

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
    if (event.target.closest(".options-input")) return;
    const activeDropdowns = document.querySelectorAll(".options-list.active");
    const activeArrows = document.querySelectorAll(".input-arrow-sign.active");
    activeDropdowns.forEach((el) => el.classList.remove("active"));
    activeArrows.forEach((el) => el.classList.remove("active"));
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

function changeTabs() {
    linksTab.classList.toggle("active");
    profileTab.classList.toggle("active");
    linkPlace.classList.toggle("active");
    profilePlace.classList.toggle("active");
}

function triggerFileUpload() {
    document.getElementById("fileInput").click();
}

if (localStorage.getItem("profileImage")) {
    profileImageUpload.src = localStorage.getItem("profileImage");
    profileImageUpload.style.visibility = "visible";
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    const fileExtension = file.name.split(".").pop().toLowerCase();
    if (!file) return;
    if (file) {
        if (file.size > 2e6) {
            profileError.textContent = "Image must be smaller than 2 MB";
            setTimeout(() => {
                profileError.textContent = "";
            }, 3000);
            return;
        } else if (fileExtension !== "png" && fileExtension !== "jpg" && fileExtension !== "jpeg") {
            profileError.textContent = "Image type must be PNG or JPG";
            setTimeout(() => {
                profileError.textContent = "";
            }, 3000);
            return;
        } else {
            const reader = new FileReader();
            reader.onload = function (e) {
                const img = new Image();
                img.onload = function () {
                    const width = img.width;
                    const height = img.height;
                    if (width > 1024 || height > 1024) {
                        profileError.textContent = "Image width cannot exceed 1024x1024";
                        setTimeout(() => {
                            profileError.textContent = "";
                        }, 2000);
                        return;
                    }
                    localStorage.setItem("profileImage", e.target.result);
                    profileImageUpload.src = `${e.target.result}`;
                    profileImageUpload.style.visibility = "visible";
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    }
}
