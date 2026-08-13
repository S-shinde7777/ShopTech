const { createProduct, getProducts, getProductById, deleteProduct, updateProduct } = require("../controller/ProductController");

const routes = require("express").Router();


routes.post("/add", createProduct);
routes.get("/get", getProducts);
routes.get("/get/:id", getProductById);
routes.delete("/delete/:id", deleteProduct);
routes.put("/update/:id", updateProduct);

module.exports = routes;