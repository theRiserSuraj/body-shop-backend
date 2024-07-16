const pool = require('../config/connection');

exports.createOrder = (req, res) => {
  const { user_id, total_amount, status } = req.body;

  pool.query('INSERT INTO orders (user_id, total_amount, status) VALUES (?, ?, ?)', 
  [user_id, total_amount, status], (err, result) => {
    if (err) return res.status(500).json({ msg: 'Error creating order' });

    res.json({
      msg: 'Order created successfully.',
      order: {
        id: result.insertId,
        user_id,
        total_amount,
        status
      }
    });
  });
};
