const express = require("express");
const router = express.Router();
const User = require("../models/user");

// Login
router.post("/login", async (req, res) => {
    try {
        const user = await User.login(req.body);

        res.send({
            ...user,
            PasswordHash: undefined
        });
    } catch (err) {
        res.status(401).send({ message: err.message });
    }
});

// Register
router.post("/register", async (req, res) => {
    try {
        const user = await User.register(req.body);

        res.send({
            ...user,
            PasswordHash: undefined
        });
    } catch (err) {
        res.status(401).send({ message: err.message });
    }
});

module.exports = router;