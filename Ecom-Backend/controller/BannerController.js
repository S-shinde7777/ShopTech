
const Banner = require("../model/Banner");
exports.addBanner = async (req, res) => {
  try {
    const { BannerName, BannerImage } = req.body;   

    const newBanner = new Banner({ BannerName, BannerImage });

    await newBanner.save();


    res.status(201).json({ success: true, message: 'Banner added successfully' });
  }
    catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
}

exports.getBannerByName = async (req, res) => {
  try {
    const { BannerName } = req.params;
    const banner = await Banner.findOne({ BannerName });
    if (!banner) {
      return res.status(404).json({ success: false, message: 'Banner not found' });
    }
    res.status(200).json({ success: true, banner });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
};

exports.getBanners = async (req, res) => {
  try {
    const banners = await Banner.find();
    res.status(200).json({ success: true, banners });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
};

exports.deleteBanner = async (req, res) => {
  try {
    const { id } = req.params;
    await Banner.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: 'Banner deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
};

exports.updateBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const { BannerName,BannerImage } = req.body;   
    await Banner.findByIdAndUpdate(id, { BannerName,BannerImage });
    res.status(200).json({ success: true, message: 'Banner updated successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
};
