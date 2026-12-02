import { fetchData, setCurrentUser } from "./main.js";

async function register(event) {
    event.preventDefault();

    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    const user = {
        firstName,
        lastName,
        username,
        password
    };

    try {
        const data = await fetchData("/user/register", user, "POST");
        setCurrentUser(data);
        window.location.href = "inventory.html";
    } catch (err) {
        alert(err.message);
    }
}

async function login(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const user = {
        username,
        password
    };

    try {
        const data = await fetchData("/user/login", user, "POST");
        setCurrentUser(data);
        window.location.href = "inventory.html";
    } catch (err) {
        alert(err.message);
    }
}

const registrationForm = document.getElementById("registrationForm");
if (registrationForm) {
    registrationForm.addEventListener("submit", register);
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", login);
}