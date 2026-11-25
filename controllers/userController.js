
import User from "../models/userModel.js";

// Create User
export const createUser = async (req, res) => {
    try {
        const { name, code } = req.body;

        if (!name || !code) {
            return res.status(400).json({
                success: false,
                message: "Name and code are required"
            });
        }

        const existingUser = await User.findOne({ code });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User code already exists"
            });
        }

        const user = await User.create({
            name,
            code
        });

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const verifyUserCode = async (req, res) => {
    try {
        const { code } = req.body;

        if (!code) {
            return res.status(400).json({
                success: false,
                message: "Please enter your code"
            });
        }

        const user = await User.findOne({
            code: code.trim()
        }).select("_id name code");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Invalid user code"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Code verified successfully",
            user
        });

    } catch (error) {
        console.error("Verify user code error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};