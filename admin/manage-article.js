
// Tiwone Malawi News - Article Publishing System

// Get article form
const articleForm = document.getElementById("articleForm");
const editingArticle = JSON.parse(
    localStorage.getItem("editArticle") || "null"
);
// Load existing article details when editing
if (editingArticle && articleForm) {

    document.getElementById("title").value = editingArticle.title || "";
    document.getElementById("category").value = editingArticle.category || "";
    document.getElementById("author").value = editingArticle.author || "";
    document.getElementById("content").value = editingArticle.content || "";
}

// ARTICLE PUBLISHING SYSTEM
if (articleForm) {

    const draftButton = document.querySelector(".draft-btn");

    const message = document.createElement("p");
    message.id = "formMessage";
    articleForm.appendChild(message);

    // Save articles
// UPLOAD PHOTOGRAPH TO CLOUDINARY
async function uploadImage(image) {
    const formData = new FormData();

    formData.append("file", image);
    formData.append("upload_preset", "tiwone_news");

    const response = await fetch(
        "https://api.cloudinary.com/v1_1/fud6uae0/image/upload",
        {
            method: "POST",
            body: formData
        }
    );

    if (!response.ok) {
        throw new Error("Photograph upload failed.");
    }

    const data = await response.json();
    return data.secure_url;
}

   async function saveArticle(status) {

        const title = document.getElementById("title").value.trim();
        const category = document.getElementById("category").value;
        const author = document.getElementById("author").value.trim();
        const content = document.getElementById("content").value.trim();

        const image = document.getElementById("image")?.files[0] || null;

             if (status === "Published" && !articleForm.checkValidity()) {
            articleForm.reportValidity();
            return;
        }

        if (status === "Draft" && !title) {
            message.textContent = "Please enter an article headline.";
            message.style.color = "red";
            return;
        }

        let imageURL = "";

if (image) {
    try {
        imageURL = await uploadImage(image);
    } catch (error) {
        message.textContent = "Photograph upload failed. Please try again.";
        message.style.color = "red";
        return;
    }
}

        const article = {
            id: Date.now(),
            title: title,
            category: category,
            author: author,
            content: content,
          imageURL: imageURL || editingArticle?.imageURL || "",
            status: status,
            date: new Date().toLocaleString()
        };


// Save or update article in Supabase
let savedArticle;
let error;

const articleData = {
    title: title,
    category: category,
    author: author,
    content: content,
    image_url: imageURL || editingArticle?.image_url || editingArticle?.imageURL || null,
    status: status.toLowerCase()
};

if (editingArticle && editingArticle.id) {

    const result = await supabaseClient
        .from("articles")
        .update(articleData)
        .eq("id", editingArticle.id)
        .select()
        .single();

    savedArticle = result.data;
    error = result.error;

} else {

    const result = await supabaseClient
        .from("articles")
        .insert([articleData])
        .select()
        .single();

    savedArticle = result.data;
    error = result.error;
}

if (error) {
    console.error("Supabase save error:", error);
    message.textContent = "Article could not be saved online: " + error.message;
    message.style.color = "red";
    return;
}

article.id = savedArticle.id;


        const articles = JSON.parse(
            localStorage.getItem("tiwoneArticles") || "[]"
        );

        if (editingArticle) {
    const index = articles.findIndex(
        item => String(item.id) === String(editingArticle.id)
    );

    if (index !== -1) {
        article.id = editingArticle.id;
        article.imageName = image
            ? image.name
            : editingArticle.imageName;

        articles[index] = article;
    } else {
        articles.push(article);
    }

    localStorage.removeItem("editArticle");
} else {
    articles.push(article);
}

        localStorage.setItem("tiwoneArticles", JSON.stringify(articles));

        message.textContent = "Article successfully saved as " + status + "!";
        message.style.color = "green";

        articleForm.reset();

        console.log("Saved article:", article);
    }

    // Publish article
    articleForm.addEventListener("submit", function(event) {
        event.preventDefault();
        saveArticle("Published");
    });

    // Save draft
    if (draftButton) {
        draftButton.addEventListener("click", function() {
            saveArticle("Draft");
        });
    }
}


// ARTICLE MANAGEMENT SYSTEM
// Store articles loaded from Supabase
let articlesCache = [];

function getArticles() {
    return articlesCache;
}

// Display articles
function displayArticles(articleData = getArticles()) {

    const articleList = document.getElementById("articleList");

    if (!articleList) return;

    articleList.innerHTML = "";

    articleData.forEach(function(article) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${article.title || ""}</td>
            <td>${article.category || ""}</td>
            <td>${article.author || ""}</td>
            <td>${article.status === "published" ? "Published" : "Draft"}</td>
           <td>${article.created_at ? new Date(article.created_at).toLocaleString() : "Not available"}</td>
            <td>
                <button type="button" onclick="editArticle('${article.id}')">Edit</button>
                <button type="button" onclick="deleteArticle('${article.id}')">Delete</button>
            </td>
        `;

        articleList.appendChild(row);
    });

    // Update statistics
    const total = document.getElementById("totalArticles");
    const published = document.getElementById("publishedArticles");
    const drafts = document.getElementById("draftArticles");

    if (total) total.textContent = getArticles().length;

    if (published) {
        published.textContent = getArticles().filter(
            article => article.status === "published"
        ).length;
    }

    if (drafts) {
        drafts.textContent = getArticles().filter(
            article => article.status === "draft"
        ).length;
    }
}


// SEARCH ARTICLES
window.searchArticles = function() {

    const searchInput = document.getElementById("searchArticle");

    if (!searchInput) return;

    const searchValue = searchInput.value.toLowerCase();

    const filteredArticles = getArticles().filter(article =>
        (article.title || "").toLowerCase().includes(searchValue)
    );

    displayArticles(filteredArticles);
};


// EDIT ARTICLES
window.editArticle = function(id) {

    const article = getArticles().find(
        item => String(item.id) === String(id)
    );

    if (!article) {
        alert("Article not found!");
        return;
    }

    localStorage.setItem("editArticle", JSON.stringify(article));

    window.location.href = "add-article.html";
};


// DELETE ARTICLES
window.deleteArticle = async function(id) {

    if (!confirm("Are you sure you want to delete this article?")) {
        return;
    }

    const { error } = await supabaseClient
        .from("articles")
        .delete()
        .eq("id", id);

    if (error) {
        console.error("Delete error:", error);
        alert("Article could not be deleted: " + error.message);
        return;
    }

    articlesCache = articlesCache.filter(
        article => String(article.id) !== String(id)
    );

    displayArticles();

    alert("Article deleted successfully!");
};

// Load articles from Supabase
async function loadArticles() {

    const articleList = document.getElementById("articleList");

    if (!articleList) return;

    const { data, error } = await supabaseClient
        .from("articles")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error loading articles:", error);
        articleList.innerHTML = "<tr><td colspan='6'>Could not load articles.</td></tr>";
        return;
    }

    articlesCache = data || [];

    displayArticles();
}

// Load articles when Manage Articles page opens
document.addEventListener("DOMContentLoaded", loadArticles);
// ARTICLE PREVIEW
const previewButton = document.getElementById("previewBtn");

if (previewButton) {

    previewButton.addEventListener("click", function() {

        const title = document.getElementById("title").value.trim();
        const category = document.getElementById("category").value;
        const author = document.getElementById("author").value.trim();
        const content = document.getElementById("content").value.trim();
        const selectedImage = document.getElementById("image").files[0];



        const imagePreview = document.getElementById("imagePreview");

const imageHTML = imagePreview &&
    imagePreview.style.display !== "none" &&
    imagePreview.src
    ? `<img src="${imagePreview.src}" style="width:100%; max-width:850px; height:420; object-fit:contain; border-radius:1px; margin:20px 0;">`
    : "";

        if (!title || !content) {
            alert("Please enter the article headline and content first.");
            return;
        }

        const previewWindow = window.open("", "_blank");

        previewWindow.document.write(`
            <html>
            <head>
                <title>Article Preview | Tiwone Malawi News</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        max-width: 800px;
                        margin: 40px auto;
                        padding: 20px;
                        line-height: 1.7;
                    }

                    h1 {
                        color: #123b2a;
                    }

                    .category {
                        color: #d35400;
                        font-weight: bold;
                    }

                    .author {
                        color: #666;
                    }
                </style>
            </head>
            <body>
                <h1>${title}</h1>
                <p class="category">${category}</p>
                <p class="author">By ${author}</p>

${imageHTML}

<hr>
                <p>${content.replace(/\n/g, "<br>")}</p>
            </body>
            </html>
        `);

        previewWindow.document.close();
    });
}

// ARTICLE IMAGE PREVIEW

const imageInput = document.getElementById("image");
const imagePreview = document.getElementById("imagePreview");

if (imageInput && imagePreview) {

    imageInput.addEventListener("change", function() {

        const selectedImage = imageInput.files[0];

        if (selectedImage) {

            if (!selectedImage.type.startsWith("image/")) {
                alert("Please select a valid image file.");
                imageInput.value = "";
                imagePreview.style.display = "none";
                return;
            }

            const imageURL = URL.createObjectURL(selectedImage);

            imagePreview.src = imageURL;
            imagePreview.style.display = "block";

        } else {
            imagePreview.style.display = "none";
        }

    });
}
