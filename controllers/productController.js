const pool = require('../config/connection');
const jwt = require('jsonwebtoken');
const executeQuery = require('../middlewares/executequery'); 

exports.getAllProducts = (req, res) => {
  pool.query('SELECT * FROM products', (err, results) => {
    if (err) return res.status(500).json({ msg: 'Error retrieving products' });

    res.json(results);
  });
};

exports.createProduct = async (req, res) => {
  const { prduct_id, product_name, price, description, category_id } = req.body;

  if (!prduct_id || !product_name || !price || !description || !category_id) {
    return res.status(400).json({ code: 400, status: 0, message: "Fields cannot be empty", data: "" });
  }

  const sql = "INSERT INTO products (product_name, price, description, category_id, product_id) VALUES (?, ?, ?, ?, ?)";
  
  try {
    const result = await executeQuery(sql, [product_name, price, description, category_id, prduct_id]);
    return res.status(201).json({
      code: 201,
      status: 1,
      message: "Product created successfully",
      data: { product_id: result.insertId, product_name, price, description, category_id, prduct_id }
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ code: 500, status: 0, message: "Database error", data: err });
  }
};

