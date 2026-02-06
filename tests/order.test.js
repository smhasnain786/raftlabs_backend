const request = require('supertest');
const app = require('../src/app');

describe('Order API', () => {
  it('should create an order', async () => {
    const res = await request(app)
      .post('/api/orders')
      .send({
        items: [{ menuId: '1', qty: 2 }],
        customer: {
          name: 'Hasnain',
          address: 'Agra, India',
          phone: '9999999999'
        }
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.status).toBe('Order Received');
  });
});
