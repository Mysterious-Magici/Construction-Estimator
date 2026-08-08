const express = require('express');
const router = express.Router();
const {
  calculate,
  parsePrompt,
  create,
  getAll,
  getOne,
  remove,
} = require('../controllers/estimateController');

router.post('/calculate', calculate);       // quick calculation, not saved
router.post('/parse-prompt', parsePrompt);   // AI: natural language -> dimensions
router.post('/', create);                    // save an estimate
router.get('/', getAll);                     // history
router.get('/:id', getOne);                  // single estimate
router.delete('/:id', remove);               // delete an estimate

module.exports = router;
