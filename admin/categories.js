
// Tiwone Malawi News - Category Management

const addCategoryBtn = document.getElementById("addCategoryBtn");
const categoryForm = document.getElementById("categoryForm");
const newCategoryForm = document.getElementById("newCategoryForm");
// Display saved categories in the table
function displaySavedCategories() {
    const table = document.getElementById("categoriesTable");

    const categories = JSON.parse(
        localStorage.getItem("tiwoneCategories") || "[]"
    );

    categories.forEach(category => {

        const alreadyDisplayed = Array.from(table.rows).some(
            row => row.cells[0].textContent === category.name
        );

        if (alreadyDisplayed) return;

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = category.name;

        const descriptionCell = document.createElement("td");
        descriptionCell.textContent = category.description;

        const actionCell = document.createElement("td");
       const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";

deleteBtn.addEventListener("click", function () {
    if (!confirm("Are you sure you want to delete this category?")) {
        return;
    }

    let categories = JSON.parse(
        localStorage.getItem("tiwoneCategories") || "[]"
    );

    categories = categories.filter(
        item => item.name !== category.name
    );

    localStorage.setItem(
        "tiwoneCategories",
        JSON.stringify(categories)
    );

    row.remove();
});

actionCell.appendChild(deleteBtn);

        row.append(nameCell, descriptionCell, actionCell);
        table.appendChild(row);
    });
}

// Load saved categories when the page opens
displaySavedCategories();

// Show category form
addCategoryBtn.addEventListener("click", function () {
    categoryForm.style.display = "block";
});

// Save category
newCategoryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const categoryName = document.getElementById("categoryName").value.trim();
    const categoryDescription = document.getElementById("categoryDescription").value.trim();

    let categories = JSON.parse(
        localStorage.getItem("tiwoneCategories") || "[]"
    );

    const categoryExists = categories.some(category =>
        category.name.toLowerCase() === categoryName.toLowerCase()
    );

    if (categoryExists) {
        alert("This category already exists.");
        return;
    }

    categories.push({
        name: categoryName,
        description: categoryDescription
    });

    localStorage.setItem("tiwoneCategories", JSON.stringify(categories));

    alert("Category saved successfully!");

    newCategoryForm.reset();
    categoryForm.style.display = "none";
});
