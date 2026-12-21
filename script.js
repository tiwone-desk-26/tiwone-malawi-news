// CONNECT TO SUPABASE
const supabaseClient = window.supabase.createClient(
    "https://bxsqldtfkaxbnbpbhtkh.supabase.co",
    "sb_publishable__kxPPvOR6XKAcTGRF9GnqA_oAodtzI5"
);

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
async function displayPublishedNews() {

    const publishedNews = document.getElementById("publishedNews");
    const newsArticles = document.getElementById("newsArticles");
    const sportsArticles = document.getElementById("sportsArticles");
    const entertainmentArticles = document.getElementById("entertainmentArticles");

    // Check whether this page has an article container
    if (!publishedNews && !newsArticles && !sportsArticles && !entertainmentArticles) {
        return;
    }

    // Get published articles from Supabase
    const { data: articles, error } = await supabaseClient
        .from("articles")
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error loading published articles:", error);
        return;
    }

    const allArticles = articles || [];

    // News categories
    const newsCategories = [
        "Politics",
        "Business",
        "Education",
        "Health",
        "Agriculture",
        "Environment",
        "International News"
    ];

    // Function to display articles inside a container
    function renderArticles(container, filteredArticles) {

        if (!container) return;

        container.innerHTML = "";

        filteredArticles.forEach(article => {

            const card = document.createElement("article");
            card.className = "news-card";

            if (article.image_url) {
                const image = document.createElement("img");
                image.src = article.image_url;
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

            const readMore = document.createElement("a");
            readMore.href = `article.html?id=${encodeURIComponent(article.id)}`;
            readMore.textContent = "Read Full Article";
            readMore.className = "read-more";

            content.appendChild(readMore);
            card.appendChild(content);
            container.appendChild(card);
        });
    }

    // Homepage: display all published articles
    renderArticles(publishedNews, allArticles);

    // News page: display news categories only
    renderArticles(
        newsArticles,
        allArticles.filter(article => newsCategories.includes(article.category))
    );

    // Sports section: display Sports articles only
    renderArticles(
        sportsArticles,
        allArticles.filter(article => article.category === "Sports")
    );

    // Entertainment section: display Entertainment articles only
    renderArticles(
        entertainmentArticles,
        allArticles.filter(article => article.category === "Entertainment")
    );
}

document.addEventListener("DOMContentLoaded", displayPublishedNews);
