// Buglyos Attila, 2025-10-26, II/E

const express = require('express');
const router = express.Router();
const researchController = require('../controllers/researchController');

router.get('/', researchController.index);
router.post('/', researchController.store);
router.put('/:id', researchController.update);
router.delete('/:id', researchController.destroy);

module.exports = router;
