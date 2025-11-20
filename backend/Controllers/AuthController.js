const UserModel = require("../Models/user");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
require('dotenv').config();

const signup = async (req, res) => {
    if (!req.body) {
        return res.status(400).json({
            message: "Request body is missing",
            success: false
        });
    }
    try {
        const { Firstname, Lastname, email, password, number } = req.body;
        const user = await UserModel.findOne({ email });
        if (user) {
            return res.status(409).json({ message: "User is already exist with this email, you can login", success: false });

        }
        const userModel = new UserModel({ Firstname, Lastname, email, password, number });
        userModel.password = await bcrypt.hash(password, 10);
        await userModel.save();

        res.status(201).json({
            message: "Signup successfully",
            success: true
        })

    } catch (error) {
        console.error("Signup Error:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message,
            success: false
        });
    }
}

const login = async (req, res) => {
    if (!req.body) {
        return res.status(400).json({
            message: "Request body is missing",
            success: false
        });
    }
    try {
        const { email, password } = req.body;
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(403).json({ message: "Auth failed email password is wrong", success: false });

        }
        const isPasswordEqual = await bcrypt.compare(password, user.password);
        if (!isPasswordEqual) {
            return res.status(403).json({ message: "Auth failed password is wrong", success: false });
        }
        const jwtToken = jwt.sign(
            { email: user.email, _id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        )


        res.status(200).json({
            message: "Login successfully",
            success: true,
            jwtToken,
            email,
            Firstname: user.Firstname
        })

    } catch (error) {
        console.error("Signup Error:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message,
            success: false
        });
    }
}


module.exports = {
    signup,
    login
}