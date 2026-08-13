
const express = require("express");
const { createOrder, getAllOrders, getOrderByUserId } = require("../controller/OrderController");

const router = require("express").Router();
router.post("/createOrder", createOrder);
router.get("/getAllOrders", getAllOrders);
router.get("/getOrderByUserId/:userId", getOrderByUserId);


module.exports = router;