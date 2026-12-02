import { getCurrentUser, fetchData } from "./main.js";

if (!getCurrentUser()) {
    window.location.replace("login.html");
}

function addInventoryItem(event) {
    event.preventDefault();

    const itemName = document.getElementById("itemName").value;
    const category = document.getElementById("category").value;
    const quantity = document.getElementById("quantity").value;

    const item = {
        itemName: itemName,
        category: category,
        quantity: quantity
    };

    console.log(item);
}

const inventoryForm = document.getElementById("inventoryForm");
if (inventoryForm) {
    inventoryForm.addEventListener("submit", addInventoryItem);
}

// Retrieve categories
async function loadCategories() {
    try {
        const categories = await fetchData(
            "/category/all", {}, "GET"
        );

        const table = document.getElementById("categoryTable");
        const dropdown = document.getElementById("category");

        table.innerHTML = "";
        dropdown.innerHTML = '<option value="">Select a category</option>';

        categories.forEach(category => {

            const row = document.createElement("tr");

            const values = [
                category.CategoryID,
                category.CategoryName,
                category.Description ?? ""
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            table.appendChild(row);

            const option = document.createElement("option");

            option.value = category.CategoryID;
            option.textContent = category.CategoryName;

            dropdown.appendChild(option);
        });

    } catch (err) {
        alert(err.message);
    }
}

// Create category
async function addCategory(event) {
    event.preventDefault();

    const category = {
        categoryName: document.getElementById("categoryName").value,
        description: document.getElementById("categoryDescription").value
    };

    try {
        await fetchData("/category/create", category, "POST");

        location.reload();

    } catch (err) {
        alert(err.message);
    }
}

const categoryForm = document.getElementById("categoryForm");

if (categoryForm && getCurrentUser()) {
    categoryForm.addEventListener("submit", addCategory);
    loadCategories();
}
