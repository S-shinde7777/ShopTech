

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../model/UserAuth');


exports.registerUser = async (req, res) => {
    try {
        const { email, password, FirstName, LastName, PhoneNo, address } = req.body;
        console.log("user data ", req.body);

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            password: hashedPassword, email,FirstName,LastName,PhoneNo,address});

        await newUser.save();

        res.status(201).json({ success: true, message: 'User registered successfully' });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error', error: err.message });
    }
};



exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: false, message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: 'Invalid email or password' });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_USER_SECRET, { expiresIn: '1d' });
        console.log("token", token);

        res.cookie("User_token", token, {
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
                id: user._id,
                email: user.email,
                FirstName: user.FirstName,
                LastName: user.LastName,
                PhoneNo: user.PhoneNo,
                address: user.address,
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error', error: err.message });
    }
};



exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    res.status(200).json({ message: "user deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone } = req.body;
    await User.findByIdAndUpdate(id, {FirstName:name, email, PhoneNo:phone });
    res.status(200).json({ success: true, message: 'user updated successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
  }
};


