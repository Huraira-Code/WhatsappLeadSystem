import mongoose from "mongoose";
import Contact from "../models/contactModel.js";
import Sim from "../models/simmodel.js";
export const createContact = async (req, res) => {
    try {
        const {
            name,
            number,
            website,
            contactOfdate,
            simId,
            firstMessage,
            secondMessage,
            userId
        } = req.body;
        console.log("create body" , req.body)
        // Validate required fields
        if (!name || !number || !simId ) {
            return res.status(400).json({
                success: false,
                message: "Name, number, simId, and message are required",
            });
        }

        // Check if SIM exists
        const sim = await Sim.findById(simId);
        console.log("sim" , sim)
        if (!sim) {
            return res.status(404).json({
                success: false,
                message: "SIM not found",
            });
        }

        // Automatically generate the first message

        // Create contact
        const contact = await Contact.create({
            name: name.trim(),
            number,
            userId,
            website: website || "",
            ContactOfDate:contactOfdate,
            dateUploaded: new Date(),
            simID: simId,
            message: [
                {
                    message: firstMessage,
                    status: "Not Sended",
                    dateSended: null,
                },
                {
                    message: secondMessage,
                    status: "Not Sended",
                    dateSended: null,
                },
            ],
        });

        return res.status(201).json({
            success: true,
            message: "Contact created successfully",
            contact,
        });
    } catch (error) {
        console.error("Create contact error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const getContactsByDateAndSim = async (req, res) => {
    try {
        const { date, simId , userId } = req.query;
        console.log(date,simId)
        // Validate required fields
        if (!date || !simId) {
            return res.status(400).json({
                success: false,
                message: "Date and simId are required",
            });
        }

        // Validate SIM ID
        if (!mongoose.Types.ObjectId.isValid(simId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid SIM ID",
            });
        }

        // Date range for the selected day
        const startDate = new Date(`${date}T00:00:00.000Z`);
        const endDate = new Date(`${date}T23:59:59.999Z`);

        const contacts = await Contact.find({
            simID: simId,
            userId:userId,
            ContactOfDate: {
                $gte: startDate,
                $lte: endDate,
            },
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: contacts.length,
            contacts,
        });

    } catch (error) {
        console.error("Get contacts error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const updateMessageStatus = async (req, res) => {
    try {
        const { contactId, messageId  } = req.body;

        // Validate required fields
        if (!contactId || !messageId) {
            return res.status(400).json({
                success: false,
                message: "Contact ID and Message ID are required",
            });
        }

        // Validate ObjectIds
        if (
            !mongoose.Types.ObjectId.isValid(contactId) ||
            !mongoose.Types.ObjectId.isValid(messageId)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid Contact ID or Message ID",
            });
        }

        // Find contact and update specific message
        const contact = await Contact.findOneAndUpdate(
            {
                _id: contactId,
                "message._id": messageId,
            },
            {
                $set: {
                    "message.$.status": "Sended",
                    "message.$.dateSended": new Date(),
                },
            },
            {
                new: true,
            }
        );

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact or message not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Message status updated successfully",
            contact,
        });

    } catch (error) {
        console.error("Update message status error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


export const getPendingContactsBySim = async (req, res) => {
    try {
        const { simId } = req.query;

        if (!simId) {
            return res.status(400).json({
                success: false,
                message: "SIM ID is required",
            });
        }

        if (!mongoose.Types.ObjectId.isValid(simId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid SIM ID",
            });
        }

        const contacts = await Contact.find({
            simID: simId,
            "message.0.status": "Sended",
            "message.1.status": "Not Sended",
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: contacts.length,
            contacts,
        });

    } catch (error) {
        console.error("Get pending contacts error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


