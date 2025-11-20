const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const contactSchema = new Schema({
    Firstname: {
        type: String,
        required: true
    },
    Lastname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    companyName: {
        type: String,
        required: true
    },
    queryType: {
        type: String,
        required: true
    }, // What would you like to know more about?
    message: {
        type: String,
        required: false
    } // optional
}, { timestamps: true });

const ContactModel = mongoose.model('contacts', contactSchema);
module.exports = ContactModel;
