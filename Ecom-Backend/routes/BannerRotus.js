
const express = require("express");
const {addBanner, getBanners, updateBanner, getBannerByName, deleteBanner}= require("../controller/BannerController")
const router = require("express").Router();

router.post("/add",addBanner);
router.get("/getBanner",getBanners);
router.put("/updateBanner/:id",updateBanner);
router.delete("/delete/:id", deleteBanner);
router.get("/getBanner/:BannerName",getBannerByName);


module.exports = router;