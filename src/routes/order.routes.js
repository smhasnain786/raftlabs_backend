const express = require('express');
const router = express.Router();
const { placeOrder, getOrder } = require('../controllers/order.controller');

router.post('/', placeOrder);
router.get('/:id', getOrder);

module.exports = router;
