const connection = require('../config/connection');

const getProductsByCategory = (req, res) => {
    const category_id = req.query.category_id;

    if (!category_id) {
        return res.status(400).json({ error: 'category_id is required' });
    }

    const query = 'SELECT product_id, product_name, category_id, price, description FROM products WHERE category_id = ?';
    
    connection.query(query, [category_id], (error, results) => {
        if (error) {
            console.error('Error fetching products:', error);
            return res.status(500).json({ error: 'Internal server error' });
        }
        
        res.json(results);
    });
};

module.exports = {
    getProductsByCategory
};
