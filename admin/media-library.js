
// Tiwone Malawi News - Media Library

const mediaGallery = document.getElementById("mediaGallery");

// Get saved articles
const articles = JSON.parse(
    localStorage.getItem("tiwoneArticles") || "[]"
);

// Display uploaded photographs
function displayMedia() {

    mediaGallery.innerHTML = "";

    const imageArticles = articles.filter(
        article => article.imageURL
    );

    if (imageArticles.length === 0) {
        mediaGallery.innerHTML = "<p>No photographs uploaded yet.</p>";
        return;
    }

    imageArticles.forEach(article => {

        const mediaCard = document.createElement("div");
        mediaCard.className = "media-card";

        const image = document.createElement("img");
        image.src = article.imageURL;
        image.alt = article.title || "News photograph";

        const title = document.createElement("h3");
        title.textContent = article.title || "Untitled article";

        mediaCard.append(image, title);

        mediaGallery.appendChild(mediaCard);
    });
}

// Load photographs
displayMedia();
