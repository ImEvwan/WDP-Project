const express = require("express");
const router = express.Router();
const Category = require("../models/category");

// C
router.post("/create", async (req, res) => {
    try {
        const category = await Category.createCategory(req.body);
        res.send(category);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

// R
router.get("/:id", async (req, res) => {
    try {
        if (req.params.id === "all") {
            const categories = await Category.getAllCategories();
            return res.send(categories);
        }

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

// U
router.put("/:id", async (req, res) => {
    try {
        const result = await Category.updateCategory(
            req.params.id, req.body
        );

        if (result.affectedRows === 0)
            return res.status(404).send({
                message: "Category does not exist!"
            });

        res.send({ message: "Category updated successfully!" });
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

// D
router.delete("/:id", async (req, res) => {
    try {
        const result = await Category.deleteCategory(req.params.id);

        if (result.affectedRows === 0)
            return res.status(404).send({
                message: "Category does not exist!"
            });

        res.send({ message: "Category deleted successfully!" });
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

module.exports = router;