const ContactModel = require('../Models/contact');

const submitContactForm = async (req, res) => {
    try {
        const contact = new ContactModel(req.body);
        await contact.save();
        res.status(201).json({
            message: "Contact form submitted successfully",
            success: true,
            contact
        });
    } catch (error) {
        console.error("Contact Form Error:", error);
        res.status(500).json({
            message: "Internal server error",
            error: error.message,
            success: false
        });
    }
};

module.exports = { submitContactForm };
