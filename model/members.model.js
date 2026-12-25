const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
    {
        username: { type: String, required: true, unique: true, trim: true, lowercase: true },
        name: { type: String, required: true, trim: true },
        role: { type: String, required: true, trim: true },
        profile: { type: String, trim: true }, // link to image or profile page
    },
    { timestamps: true }
);

module.exports = mongoose.model("Member", memberSchema);