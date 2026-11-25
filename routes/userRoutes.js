
import express from "express";
import {
    createUser,
    verifyUserCode,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/", createUser);
router.post("/verify-code", verifyUserCode);

export default router;
