const Product = require("../model/Product");

exports.createProduct = async (req, res) => {
  try {
    const { productName, productImage, productDescription, productPrice, CategoriesId } = req.body;
    const product = new Product({ productName, productImage, productDescription, productPrice, CategoriesId });
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('CategoriesId',"CategoriesName CategoriesImage");
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProductById = async (req, res) => {  
  try {
    const product = await Product.findById(req.params.id).populate('CategoriesId');
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { productName, productImage, productDescription, productPrice, CategoriesId } = req.body;
    const product = await Product.findByIdAndUpdate(req.params.id, { productName, productImage, productDescription, productPrice, CategoriesId }, { new: true }).populate('CategoriesId');
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
