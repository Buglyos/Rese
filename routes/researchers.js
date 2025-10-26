// Buglyos Attila, 2025-10-26, II/E

const express = require('express');
const router = express.Router();
const researchersController = require('../controllers/researchersController');

router.get('/', researchersController.index);
router.post('/', researchersController.store);
router.put('/:id', researchersController.update);
router.delete('/:id', researchersController.destroy);

module.exports = router;
