async function fetchData(route = "", data = {}, methodType = "GET") {
    const response = await fetch(route, {
        method: methodType,
        headers: {
            "Content-Type": "application/json"
        },
        body: methodType === "GET"
            ? undefined
            : JSON.stringify(data)
    });

    if (response.ok) {
        return await response.json();
    } else {
        throw await response.json();
    }
}

// Set user
function setCurrentUser(user) {
    localStorage.setItem("user", JSON.stringify(user));
}

// Get user
function getCurrentUser() {
    return JSON.parse(localStorage.getItem("user"));
}

// Remove user
function removeCurrentUser() {
    localStorage.removeItem("user");
}

export {fetchData, setCurrentUser, getCurrentUser, removeCurrentUser};

const nav = document.querySelector("nav");

if (nav) {
    if (getCurrentUser()) {
        nav.innerHTML = `
            <a href="index.html">Home</a> |
            <a href="inventory.html">Inventory</a> |
            <a href="#" id="logout">Logout</a>
        `;

        document.getElementById("logout")
            .addEventListener("click", logout);

    } else {
        nav.innerHTML = `
            <a href="index.html">Home</a> |
            <a href="login.html">Login</a> |
            <a href="register.html">Register</a>
        `;
    }
}

function logout(event) {
    event.preventDefault();
    removeCurrentUser();
    window.location.href = "login.html";
}