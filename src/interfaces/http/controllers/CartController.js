class CartController {
  constructor({ addToCart, getCart, getCartItem, updateCartItem, removeFromCart }) {
    this.addToCart = addToCart;
    this.getCart = getCart;
    this.getCartItem = getCartItem;
    this.updateCartItem = updateCartItem;
    this.removeFromCart = removeFromCart;
  }

  add = async (req, res, next) => {
    try {
      const item = await this.addToCart.execute(req.body);
      res.status(201).json(item);
    } catch (err) { next(err); }
  };

  getForUser = async (req, res, next) => {
    try {
      const cart = await this.getCart.execute(req.params.userId);
      res.json(cart);
    } catch (err) { next(err); }
  };

  getItem = async (req, res, next) => {
    try {
      const item = await this.getCartItem.execute({
        userId: req.params.userId,
        productId: req.params.productId,
      });
      res.json(item);
    } catch (err) { next(err); }
  };

  update = async (req, res, next) => {
    try {
      const item = await this.updateCartItem.execute({
        userId: req.params.userId,
        productId: req.params.productId,
        quantity: req.body.quantity,
      });
      res.json(item);
    } catch (err) { next(err); }
  };

  remove = async (req, res, next) => {
    try {
      const result = await this.removeFromCart.execute({
        userId: req.params.userId,
        productId: req.params.productId,
      });
      res.json(result);
    } catch (err) { next(err); }
  };
}

module.exports = CartController;
