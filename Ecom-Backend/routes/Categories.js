const { addCategory, getCategories, deleteCategory, updateCategory } = require("../controller/CategoriesController");

const rotuer = require("express").Router();

rotuer.post("/add", addCategory);
rotuer.get("/get", getCategories);
rotuer.delete("/delete/:id", deleteCategory);
rotuer.put("/update/:id", updateCategory);

module.exports = rotuer;