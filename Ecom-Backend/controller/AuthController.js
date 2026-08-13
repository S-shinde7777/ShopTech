const AuthAdmin = require("../model/AuthAdmin");

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


exports.registerAdmin = async (req, res) => {
  try {
    const { email, password ,name, PhoneNo } = req.body;
    console.log("admin data ", req.body);

    const existingAdmin = await AuthAdmin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ success: false, message: 'Admin already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newAdmin = new AuthAdmin({ email, password: hashedPassword, name, PhoneNo });

    await newAdmin.save();

    res.status(201).json({ success: true, message: 'Admin registered successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
};



exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await AuthAdmin.findOne({ email });
    if (!admin) {
      return res.status(400).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: admin._id }, process.env.JWT_ADMIN_SECRET, { expiresIn: '1d' });
    console.log("token",token);
    
      res.cookie("Admin_token", token, {
        httpOnly: true,
         secure: false,
        sameSite: "lax",
         
        maxAge: 7 * 24 * 60 * 60 * 1000, 
      });


  res.status(200).json({ 
      success: true, 
      message: 'Login successful', 
      token, 
      data: {
        id: admin._id,
      
        email: admin.email,
     
      }
    });;
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
};

 