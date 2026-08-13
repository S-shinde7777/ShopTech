const Categories = require("../model/Categories");

exports.addCategory = async (req, res) => {
  try {
    const { CategoriesName, CategoriesImage, Description } = req.body;  

    const newCategory = new Categories({ CategoriesName, CategoriesImage, Description });

    await newCategory.save();       

    res.status(201).json({ success: true, message: 'Category added successfully' });
  }
    catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  } 
}
exports.getCategories = async (req, res) => {
  try {
    const categories = await Categories.find();
    res.status(200).json({ success: true, categories });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
};
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await Categories.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: 'Category deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
};
exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { CategoriesName, CategoriesImage, Description } = req.body;
    await Categories.findByIdAndUpdate(id, { CategoriesName, CategoriesImage, Description });
    res.status(200).json({ success: true, message: 'Category updated successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
};