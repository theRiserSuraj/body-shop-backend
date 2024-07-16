const connection = require('../config/connection');

exports.addToCart = (req, res) => {
  const { user_id, product_id, quantity,  } = req.body;
  const created_at = new Date();

  if (!user_id || !product_id || !quantity) {
    return res.status(400).json({ message: 'Fields cannot be empty' });
  }

  const query = 'INSERT INTO cart (user_id, product_id, quantity, created_at) VALUES (?, ?, ?, ?)';
  connection.query(query, [user_id, product_id, quantity, created_at], (err, result) => {
    if (err) {
      console.error('Error adding to cart:', err);
      return res.status(500).json({ message: 'Database error', data: err });
    }

    res.status(201).json({
      message: 'Item added to cart successfully.',
      cart_item: {
        user_id,
        product_id,
        quantity,
      },
    });
  });
};

exports.getCartItems = (req, res) => {
  const { user_id } = req.query;

  if (!user_id) {
    return res.status(400).json({ message: 'user_id is required' });
  }

  const query = `
    SELECT cart.id, products.product_name, products.description, products.price, products.category_id
    FROM cart
    JOIN products ON cart.product_id = products.product_id
    WHERE cart.user_id = ?
  `;
  connection.query(query, [user_id], (err, results) => {
    if (err) {
      console.error('Error retrieving cart items:', err);
      return res.status(500).json({ message: 'Database error', data: err });
    }

    res.status(200).json(results);
  });
};
