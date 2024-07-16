const express = require('express');
const app = express();
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const orderDetailRoutes = require('./routes/orderDetailsRoutes');
const addressRoutes = require('./routes/addressRoutes');
const pool = require('./config/connection');
const getAllProductsByCategoryId = require('./routes/getproductsbycat');
const cartController = require('./routes/cartRouter');

app.use(express.json());
app.use('/', userRoutes);
app.use('/', productRoutes);
app.use('/', orderRoutes);
app.use('/', categoryRoutes);
app.use('/', orderDetailRoutes);
app.use('/', addressRoutes);
app.use('/', getAllProductsByCategoryId);
app.use('/', cartController);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
