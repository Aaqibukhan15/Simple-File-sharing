const express = require('express');
const router = express.Router();
const { submitContactForm } = require('../Controllers/ContactController');
const contactValidation = require('../Middlewares/ContactValidation');

// POST /contact
router.post('/', contactValidation, submitContactForm);

module.exports = router;
