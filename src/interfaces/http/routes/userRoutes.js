const { Router } = require('express');

module.exports = (userController) => {
  const router = Router();
  router.get('/', userController.list);
  router.get('/:id', userController.getById);
  router.post('/', userController.create);
  return router;
};
