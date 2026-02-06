const { v4: uuid } = require('uuid');

const orders = [];

const STATUS_FLOW = [
  'Order Received',
  'Preparing',
  'Ready',
  'Out for Delivery',
  'Delivered'
];

exports.createOrder = (data) => {
  const order = {
    id: uuid(),
    ...data,
    status: STATUS_FLOW[0],
    createdAt: new Date()
  };

  orders.push(order);
  simulateStatus(order.id);

  return order;
};

exports.getOrderById = (id) => {
  return orders.find(o => o.id === id);
};

function simulateStatus(orderId) {
  let index = 0;

  const interval = setInterval(() => {
    const order = orders.find(o => o.id === orderId);
    if (!order || index >= STATUS_FLOW.length - 1) {
      clearInterval(interval);
      return;
    }

    index++;
    order.status = STATUS_FLOW[index];
  }, 15000);
}
