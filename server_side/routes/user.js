const express = require('express');
const router = express.Router();
const User = require('../models/user');


// User registration
router.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validate user input
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "User already exists" });
        }

        // Create new user
        const newUser = new User({ username, email, password });
        await newUser.save();

        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        console.error("Error registering user:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});


// User login
router.post( "/login", async (req, res) => {
    try {
        const { name, password} = req.body;
        const user = await User.findOne({ name });

        // Validate user input
        if (!name || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check if user exists
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Validate password
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        res.status(200).json({ message: "Login successful" });
    } catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Get user profile
router.get("/:id", async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findById(userId).select('-password'); 
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        console.error("Error fetching user profile:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Update user profile
router.put("/:id", async (req, res) => {
    try {
        const userId = req.params.id;
        const { username, email, password } = req.body;

        // Validate user input
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Update user information
        const updatedUser = await User.findByIdAndUpdate(userId, { username, email, password }, { new: true });
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User profile updated successfully", user: updatedUser });
    } catch (error) {
        console.error("Error updating user profile:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

module.exports = router;