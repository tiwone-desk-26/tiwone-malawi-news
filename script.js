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



