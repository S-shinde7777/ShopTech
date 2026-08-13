const mongoose = require("mongoose");
const  ProductSchema = new mongoose.Schema(
    {
        CategoriesId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Categories",
            required: true
        },
        productName: {
            type: String,
            required: true
        },
        productImage: {
            type: String,
            required: true
        },
        productDescription: {
            type: String,
            required: true
        },

        productPrice: {
            type: Number,
            required: true
        },

    },
    {
        timestamps: true
    });
    module.exports = mongoose.model("Product", ProductSchema);

