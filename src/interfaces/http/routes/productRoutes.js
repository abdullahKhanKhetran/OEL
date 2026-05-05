const { Router } = require('express');

module.exports = (productController) => {
  const router = Router();
  router.post('/', productController.create);
  router.get('/user/:userId', productController.listForUser);
  return router;
};
