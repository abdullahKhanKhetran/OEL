const { Router } = require('express');
const userRoutes = require('./userRoutes');
const productRoutes = require('./productRoutes');
const cartRoutes = require('./cartRoutes');
const db = require('../../../infrastructure/database/postgres');

module.exports = ({ userController, productController, cartController }) => {
  const router = Router();

  router.get('/health', async (req, res) => {
    try {
      const { rows } = await db.query('SELECT 1 AS ok');
      res.json({ status: 'ok', db: rows[0].ok === 1 });
    } catch (err) {
      res.status(500).json({ status: 'error', message: err.message });
    }
  });

  router.use('/users', userRoutes(userController));
  router.use('/products', productRoutes(productController));
  router.use('/cart', cartRoutes(cartController));
  return router;
};
