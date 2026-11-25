
import express from "express";

import {
    createContact,
    getContactsByDateAndSim,
    updateMessageStatus,
    getPendingContactsBySim,
} from "../controllers/contactController.js";

const router = express.Router();

// Create a new contact
router.post("/", createContact);

// Get contacts by upload date and SIM ID
router.get("/by-date-sim", getContactsByDateAndSim);

// Update a specific message status to Sended
router.patch("/update-message-status", updateMessageStatus);

// Get contacts where message 1 is Sended and message 2 is Not Sended
router.get("/pending-by-sim", getPendingContactsBySim);

export default router;
