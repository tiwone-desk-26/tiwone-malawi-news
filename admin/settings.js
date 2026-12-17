
// Tiwone Malawi News - Website Settings

const settingsForm = document.getElementById("settingsForm");

const websiteName = document.getElementById("websiteName");
const tagline = document.getElementById("tagline");
const description = document.getElementById("description");
const adminName = document.getElementById("adminName");

const settingsMessage = document.getElementById("settingsMessage");

// Load saved settings
const savedSettings = JSON.parse(
    localStorage.getItem("tiwoneSettings") || "null"
);

if (savedSettings) {
    websiteName.value = savedSettings.websiteName || "";
    tagline.value = savedSettings.tagline || "";
    description.value = savedSettings.description || "";
    adminName.value = savedSettings.adminName || "";
}

// Save settings
settingsForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const settings = {
        websiteName: websiteName.value.trim(),
        tagline: tagline.value.trim(),
        description: description.value.trim(),
        adminName: adminName.value.trim()
    };

    localStorage.setItem(
        "tiwoneSettings",
        JSON.stringify(settings)
    );

    settingsMessage.textContent = "Settings saved successfully!";
    settingsMessage.style.color = "green";

});
