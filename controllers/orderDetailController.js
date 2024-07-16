const pool = require('../config/connection');

exports.createOrderDetail = (req, res) => {
  const { order_id, product_id, quantity, price } = req.body;

  pool.query('INSERT INTO order_details (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)', 
  [order_id, product_id, quantity, price], (err, result) => {
    if (err) return res.status(500).json({ msg: 'Error creating order detail' });

    res.json({
      msg: 'Order detail created successfully.',
      order_detail: {
        order_id,
        product_id,
        quantity,
        price
      }
    });
  });
};




