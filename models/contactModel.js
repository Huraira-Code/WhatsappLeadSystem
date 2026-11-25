import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
    {
        message: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            enum: ["Sended", "Not Sended"],
            default: "Not Sended",
        },
        dateSended: {
            type: Date,
            default: null,
        },
    },
    { _id: true }
);

const contactSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        name: {
            type: String,
            required: true,
        },
        number: {
            type: String,
            required: true,
        },
        website: {
            type: String,
            default: "",
        },
        message: {
            type: [messageSchema],
            default: [],
        },
        ContactOfDate: {
            type: Date,
        },
        dateUploaded: {
            type: Date,
            default: Date.now,
        },
        simID: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Sim",
            default: null,
        },
    },
    { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);