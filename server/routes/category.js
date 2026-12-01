const express = require("express");
const router = express.Router();
const Category = require("../models/category");

// CREATE
router.post("/create", async (req, res) => {
    try {
        const category = await Category.createCategory(req.body);
        res.send(category);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

// READ
router.get("/:id", async (req, res) => {
    try {
        const category = await Category.getCategoryById(req.params.id);

        if (!category)
            return res.status(404).send({
                message: "Category does not exist!"
            });

        res.send(category);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

module.exports = router;