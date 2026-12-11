const express = require('express');
const rateLimit = require('express-rate-limit');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/rbac');
const { respondToAssistant } = require('../controllers/assistantController');

const router = express.Router();

const assistantLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  message: {
    success: false,
    message: 'Too many assistant requests. Please wait a minute and try again.'
  }
});

router.post('/respond', assistantLimiter, authenticate, authorize('THERAPIST', 'CLIENT'), respondToAssistant);

module.exports = router;
