const express = require("express");
const { registerUser, loginUser, getUsers, deleteUser, updateUser } = require("../controller/UserController");




const router = express.Router();

router.post("/register",registerUser ); 
router.post("/login",loginUser ); 
router.get("/get", getUsers);
router.delete("/delete/:id", deleteUser);
router.put("/update/:id", updateUser);





module.exports = router;
