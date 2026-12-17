// Tiwone Malawi News - Article Publishing System

const articleForm=document.getElementById("articleForm");

if (articleForm)
{
    const draftButton =document.querySelector(".draft-btn");

    // Create a message area

    const message =document.createElement("p");
    message.id = "formMessage"; articleForm.appendChild(message);

    // Function for saving articles
    function saveArticle(status) 
    {
        const title =document.getElementById("title").value.trim();

        const category =document.getElementById("category").value;

        const author =document.getElementById("author").value.trim();

        const content =document.getElementById("content").value.trim();

        const image =document.getElementById("image")?.files[0] || null;

        if (status === "Published" && !articleForm.checkValidity())

            {
                articleForm.reportValidity();
                return;
            }

            if (status == "Draft" && !title)
            {
                message.textContent ="Please enter an article headline.";
                message.style.color ="red";
                return;
            }

            // Create article information
            const article =
            {
                id: Date.now(),
                title: title,
                category: category,
                author: author,
                content: content,
                imageName: image ?
                image.name : "",
                status: status,
                date: new
                Date().toLocaleString()
            };

            // Get previously saved articles
            const articles =
            JSON.parse(localStorage.getItem("tiwoneArticles") || "[]");

            // Save new article
            articles.push(article);
            localStorage.setItem("tiwoneArticles", JSON.stringify(articles));

            // Display confirmation
            message.textContent ="Article successfully saved as " + status + "!";
            message.style.color ="green",

            // Clear the form
            articleForm.reset();
            console.log("Saved article:",article);
        }

            // Publish article
            articleForm.addEventListener("submit", function(event)
            {event.preventDefault(); saveArticle("Published");});

            // Save article as draft
            draftButton.addEventListener("click", function()
            {saveArticle("Draft");})
        

              }

              window.searchArticles = function() {

    const searchValue = document
        .getElementById("searchArticle")
        .value.toLowerCase();

    const articles = JSON.parse(
        localStorage.getItem("tiwoneArticles") || "[]"
    );

    const filteredArticles = articles.filter(article =>
        (article.title || "").toLowerCase().includes(searchValue)
    );

    displayArticles(filteredArticles);
};

            

            










        
