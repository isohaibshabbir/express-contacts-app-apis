const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    number: { type: Number, required: true },
    initials: { type: String },
}, { autoIndex: true, timestamps: true });

module.exports = mongoose.model('Contact', contactSchema);