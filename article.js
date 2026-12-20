
// CONNECT TO SUPABASE
const supabaseClient = window.supabase.createClient(
    "https://bxsqldtfkaxbnbpbhtkh.supabase.co",
    "sb_publishable__kxPPvOR6XKAcTGRF9GnqA_oAodtzI5"
);

// GET THE ARTICLE ID FROM THE URL
const urlParams = new URLSearchParams(window.location.search);
const articleId = urlParams.get("id");

// LOAD THE FULL ARTICLE
async function loadFullArticle() {

    if (!articleId) {
        document.getElementById("articleTitle").textContent =
            "Article not found.";
        return;
    }

    const { data: article, error } = await supabaseClient
        .from("articles")
        .select("*")
        .eq("id", articleId)
        .eq("status", "published")
        .single();

    if (error || !article) {
        document.getElementById("articleTitle").textContent =
            "Article could not be found.";
        console.error("Article loading error:", error);
        return;
    }

    document.getElementById("articleCategory").textContent =
        article.category || "News";

    document.getElementById("articleTitle").textContent =
        article.title;

    document.getElementById("articleAuthor").textContent =
        "By " + (article.author || "Tiwone Malawi News");

    document.getElementById("articleDate").textContent =
        article.created_at
            ? new Date(article.created_at).toLocaleDateString()
            : "";

    const articleImage = document.getElementById("articleImage");

    if (article.image_url) {
        articleImage.src = article.image_url;
        articleImage.alt = article.title;
    } else {
        articleImage.style.display = "none";
    }

    document.getElementById("articleContent").textContent =
        article.content;
}

// RUN THE FUNCTION
document.addEventListener("DOMContentLoaded", loadFullArticle);
