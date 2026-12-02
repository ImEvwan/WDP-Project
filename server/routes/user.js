const express = require("express");
const router = express.Router();
const User = require("../models/user");

// C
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

// R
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

// U
router.put("/:id", async (req, res) => {
    try {
        const result = await User.updateUser(
            req.params.id, req.body
        );

        if (result.affectedRows === 0)
            return res.status(404).send({
                message: "User does not exist!"
            });

        res.send({ message: "User updated successfully!" });
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

// D
router.delete("/:id", async (req, res) => {
    try {
        const result = await User.deleteUser(req.params.id);

        if (result.affectedRows === 0)
            return res.status(404).send({
                message: "User does not exist!"
            });

        res.send({ message: "User deleted successfully!" });
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

module.exports = router;