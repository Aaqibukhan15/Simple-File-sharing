const jwt = require('jsonwebtoken');
const Joi = require('joi');

const contactValidation = (req, res, next) => {
    // 🔹 Step 1: Check for Authorization Header
    const auth = req.headers['authorization'];
    if (!auth) {
        return res.status(403).json({
            message: "Unauthorized, JWT token is required"
        });
    }

    try {
        // 🔹 Step 2: Verify JWT Token
        const decoded = jwt.verify(auth, process.env.JWT_SECRET);
        req.user = decoded; // attach user info to request
    } catch (error) {
        return res.status(403).json({
            message: "Unauthorized, JWT token is invalid",
            error: error.message
        });
    }

    // 🔹 Step 3: Validate Contact Form Data
    const schema = Joi.object({
        Firstname: Joi.string().min(2).max(100).required(),
        Lastname: Joi.string().min(2).max(100).required(),
        email: Joi.string().email().required(),
        phone: Joi.string().min(7).max(15).required(),
        country: Joi.string().required(),
        companyName: Joi.string().required(),
        queryType: Joi.string().required(),
        message: Joi.string().optional()
    });

    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            message: "Bad request",
            error: error.details[0].message
        });
    }

    // 🔹 Step 4: Move to next middleware/controller
    next();
};

module.exports = contactValidation;
