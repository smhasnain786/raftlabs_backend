const { z } = require('zod');

exports.orderSchema = z.object({
  items: z.array(
    z.object({
      menuId: z.string(),
      qty: z.number().min(1)
    })
  ).min(1),
  customer: z.object({
    name: z.string().min(1),
    address: z.string().min(5),
    phone: z.string().min(10)
  })
});
