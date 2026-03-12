const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Rota POST para registrar: /api/auth/registrar
router.post('/registrar', authController.registrar);

// Rota POST para login: /api/auth/login
router.post('/login', authController.login);

module.exports = router;