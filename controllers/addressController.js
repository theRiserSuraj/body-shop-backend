const connection = require('../config/connection');

exports.getAddressByUserId = (req, res) => {
  const { Id } = req.query;

  if (!Id) {
    return res.status(400).json({ error: 'user_id is required' });
  }

  const query = 'SELECT * FROM addresses WHERE Id = ?';

  connection.query(query, [Id], (error, results) => {
    if (error) {
      console.error('Error fetching address:', error);
      return res.status(500).json({ error: 'Internal server error' });
    }

    res.json(results);
  });
};

exports.createAddress = (req, res) => {
  const {  address_line_1, address_line_2, city, state, country, postal_code } = req.body;

  const query = 'INSERT INTO addresses ( address_line_1, address_line_2, city, state, country, postal_code) VALUES ( ?, ?, ?, ?, ?, ?)';
  
  connection.query(query, [ address_line_1, address_line_2, city, state, country, postal_code], (error, results) => {
    if (error) {
      console.error('Error creating address:', error);
      return res.status(500).json({ error: 'Internal server error' });
    }

    res.status(201).json({
      msg: 'Address created successfully.',
      address: {
        address_line_1,
        address_line_2,
        city,
        state,
        country,
        postal_code
      }
    });
  });
};
