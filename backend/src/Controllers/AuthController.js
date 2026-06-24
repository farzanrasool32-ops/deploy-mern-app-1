const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../Models/user");

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists, please login",
        success: false,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userModel({ name, email, password: hashedPassword });
    await newUser.save();
    return res.status(201).json({
      message: "Signup successfully",
      success: true,
    });
  } catch (error) {
    console.log(" Error:", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Email:", email);

    const existingUser = await userModel.findOne({ email });

    console.log("Found User:", existingUser);

    if (!existingUser) {
      return res.status(403).json({
        message: "Authentication failed",
        success: false,
      });
    }

    const isPassEqual = await bcrypt.compare( password, existingUser.password );

    console.log("Password Match:", isPassEqual);

    if (!isPassEqual) {
      return res.status(403).json({
        message: "Authentication failed",
        success: false,
      });
    }

    const jwtToken = jwt.sign(
      {
        email: existingUser.email,
        _id: existingUser._id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    return res.status(200).json({
      message: "Login successfully",
      success: true,
      jwtToken,
      email: existingUser.email,
      name: existingUser.name,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};

module.exports = {
  signup,
  login,
};
