
import Sim from "../models/simmodel.js";

export const createSim = async (req, res) => {
    try {
        const { name, number,userId} = req.body;

        // Validate required fields
        if (!name || !number) {
            return res.status(400).json({
                success: false,
                message: "Name and number are required",
            });
        }

        // Create Sim
        const sim = await Sim.create({
            name: name.trim(),
            number,
            userId
        });

        return res.status(201).json({
            success: true,
            message: "SIM created successfully",
            sim,
        });
    } catch (error) {
        console.error("Create SIM error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};



export const getAllSims = async (req, res) => {
    try {
        const { userId } = req.params;

        const sims = await Sim.find({ userId }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "SIMs retrieved successfully",
            count: sims.length,
            sims,
        });
    } catch (error) {
        console.error("Get all SIMs error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};
