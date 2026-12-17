function searchnews() {

    // Get the search input
    let searchInput = document
    .getElementById("newsSearch")
    .value.toLowerCase();

    // Get all news cards
        let newscards = document
        .querySelectorAll(".news-card");

        // Search through every news card 
        newscards.forEach(function(card)
         {
            let headline = card
            .querySelector("h3")
            .textContent.toLowerCase();

        let description = card
        .querySelector("p")
        .textContent.toLowerCase();

        // Check whether the news matches
        if (
            headline.includes(searchInput) ||

            description.includes(searchInput)

) {
    card.style.display = "block";
} else {
    card.style.display = "none";
}
    });
}

// DISPLAY PUBLISHED ARTICLES
function displayPublishedNews() {
    const publishedNews = document.getElementById("publishedNews");
    const newsArticles = document.getElementById("newsArticles");
    const sportsArticles = document.getElementById("sportsArticles");

    if (!publishedNews && !newsArticles) return;
    const displayContainer = sportsArticles || newsArticles || publishedNews;

    const articles = JSON.parse(
        localStorage.getItem("tiwoneArticles") || "[]"
    );

   const newsCategories = [
    "Politics",
    "Business",
    "Education",
    "Health",
    "Agriculture",
    "Environment",
    "International News"
];
const publishedArticles = articles.filter(article =>
    article.status === "Published" &&
    (
        (!newsArticles && !sportsArticles) ||
        (newsArticles && newsCategories.includes(article.category)) ||
        (sportsArticles && article.category === "Sports")
    )
);
    displayContainer.innerHTML = "";

    publishedArticles.forEach(article => {
        const card = document.createElement("article");
        card.className = "news-card";

        if (article.imageURL) {
            const image = document.createElement("img");
            image.src = article.imageURL;
            image.alt = article.title || "News photograph";
            card.appendChild(image);
        }

        const content = document.createElement("div");
        content.className = "news-content";

        const category = document.createElement("span");
        category.className = "category";
        category.textContent = article.category || "News";

        const heading = document.createElement("h3");
        heading.textContent = article.title || "";

        const paragraph = document.createElement("p");
        paragraph.textContent = (article.content || "").substring(0, 150);

        content.append(category, heading, paragraph);
        card.appendChild(content);

        displayContainer.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", displayPublishedNews);


