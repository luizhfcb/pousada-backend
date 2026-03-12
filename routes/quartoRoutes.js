const express = require('express');
const router = express.Router();
const quartoController = require('../controllers/quartoController');

// Importando o nosso "leão de chácara"
const authMiddleware = require('../middlewares/authMiddleware');

// ROTA PÚBLICA (READ): Qualquer pessoa pode ver os quartos (GET)
router.get('/', quartoController.listarQuartos);

// ROTAS PROTEGIDAS: Precisa do Token JWT para acessar (POST, PUT, DELETE)
router.post('/', authMiddleware, quartoController.criarQuarto);
router.put('/:id', authMiddleware, quartoController.atualizarQuarto);
router.delete('/:id', authMiddleware, quartoController.deletarQuarto);

module.exports = router;