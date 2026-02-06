const { orderSchema } = require('../validations/order.schema');
const orderService = require('../services/order.service');

exports.placeOrder = (req, res) => {
  try {
    orderSchema.parse(req.body);
    const order = orderService.createOrder(req.body);
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.errors });
  }
};

exports.getOrder = (req, res) => {
  const order = orderService.getOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  res.json(order);
};
