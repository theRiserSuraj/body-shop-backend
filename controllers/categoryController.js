const jwt = require('jsonwebtoken');
const { executeQuery } = require('../middlewares/categoryexecuteQuery');
const connection = require('../config/connection'); 

exports.createCategory = async (req, res) => {
  const { category_name, description } = req.body;
  try {
    const result = await executeQuery(
      'INSERT INTO categories (category_name, description) VALUES (?, ?)',
      [category_name, description]
    );

   
    res.status(201).json({
      message: 'Category created successfully.',
      category: { id: result.insertId, name: category_name, description }
    });
  } catch (err) {
       res.status(500).json({ error: err.message });
  }
};


