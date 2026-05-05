const { Router } = require('express');

module.exports = (cartController) => {
  const router = Router();
  router.post('/', cartController.add);
  router.get('/:userId', cartController.getForUser);
  router.get('/:userId/:productId', cartController.getItem);
  router.put('/:userId/:productId', cartController.update);
  router.delete('/:userId/:productId', cartController.remove);
  return router;
};
