import express from "express";
import {
    createSim,
    getAllSims,
} from "../controllers/simController.js";

const router = express.Router();

router.post("/", createSim);
router.get("/user/:userId", getAllSims);

export default router;