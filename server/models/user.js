const con = require("./db_connect");
const bcrypt = require("bcrypt");

async function createUserTable() {
    let sql = `
        CREATE TABLE IF NOT EXISTS User (
            UserID INT NOT NULL AUTO_INCREMENT,
            FirstName VARCHAR(255) NOT NULL,
            LastName VARCHAR(255) NOT NULL,
            Username VARCHAR(255) NOT NULL UNIQUE,
            PasswordHash VARCHAR(255) NOT NULL,
            PRIMARY KEY (UserID)
        );
    `;

    await con.query(sql);
}

createUserTable();

// Check if user exists
async function userExists(user) {
    let sql = `
        SELECT * FROM User
        WHERE Username = ?;
    `;

    let cuser = await con.query(sql, [user.username]);
    return cuser[0];
}

// READ - Login
async function login(user) {
    let cuser = await userExists(user);

    if (!cuser)
        throw Error("Username does not exist!");

    let match = await bcrypt.compare(
        user.password, cuser.PasswordHash
    );

    if (!match)
        throw Error("Password incorrect!");

    return cuser;
}

// CREATE - Register
async function register(user) {
    let cuser = await userExists(user);

    if (cuser)
        throw Error("Username already in use!");

    let hashedPassword = await bcrypt.hash(user.password, 10);

    let sql = `
        INSERT INTO User
        (FirstName, LastName, Username, PasswordHash)
        VALUES (?, ?, ?, ?);
    `;

    await con.query(sql, [
        user.firstName,
        user.lastName,
        user.username,
        hashedPassword
    ]);

    return await userExists(user);
}

module.exports = { login, register };