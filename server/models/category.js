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

// C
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

// R
async function getCategoryById(id) {
    let sql = `
        SELECT * FROM Category
        WHERE CategoryID = ?;
    `;

    let category = await con.query(sql, [id]);

    return category[0];
}

// U
async function updateCategory(id, category) {
    let sql = `
        UPDATE Category
        SET CategoryName = ?, Description = ?
        WHERE CategoryID = ?;
    `;

    return await con.query(sql, [
        category.categoryName,
        category.description ?? null,
        id
    ]);
}

// D
async function deleteCategory(id) {
    let sql = `
        DELETE FROM Category
        WHERE CategoryID = ?;
    `;

    return await con.query(sql, [id]);
}

async function getAllCategories() {
    let sql = `
        SELECT * FROM Category
        ORDER BY CategoryID;
    `;

    return await con.query(sql);
}

module.exports = {createCategory, getCategoryById, getAllCategories, updateCategory, deleteCategory};