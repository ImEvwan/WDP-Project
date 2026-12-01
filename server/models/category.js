const con = require("./db_connect");

async function createCategoryTable() {
    let sql = `
        CREATE TABLE IF NOT EXISTS Category (
            CategoryID INT NOT NULL AUTO_INCREMENT,
            CategoryName VARCHAR(255) NOT NULL UNIQUE,
            Description TEXT,
            PRIMARY KEY (CategoryID)
        );
    `;

    await con.query(sql);
}

createCategoryTable();

// CREATE - Add a category
async function createCategory(category) {
    let sql = `
        INSERT INTO Category (CategoryName, Description)
        VALUES (?, ?);
    `;

    let result = await con.query(sql, [
        category.categoryName,
        category.description ?? null
    ]);

    return await getCategoryById(result.insertId);
}

// READ - Find a category by ID
async function getCategoryById(id) {
    let sql = `
        SELECT * FROM Category
        WHERE CategoryID = ?;
    `;

    let category = await con.query(sql, [id]);

    return category[0];
}

module.exports = { createCategory, getCategoryById };