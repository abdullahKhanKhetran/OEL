class AddToCart {
  constructor({ cartRepository, productRepository, userRepository }) {
    this.cartRepository = cartRepository;
    this.productRepository = productRepository;
    this.userRepository = userRepository;
  }

  async execute({ userId, productId, quantity = 1 }) {
    if (!userId || !productId) {
      const err = new Error('userId and productId are required');
      err.status = 400;
      throw err;
    }
    if (quantity < 1) {
      const err = new Error('quantity must be >= 1');
      err.status = 400;
      throw err;
    }
    const user = await this.userRepository.findById(userId);
    if (!user) { const e = new Error('User not found'); e.status = 404; throw e; }

    const product = await this.productRepository.findById(productId);
    if (!product) { const e = new Error('Product not found'); e.status = 404; throw e; }

    return this.cartRepository.addItem({ userId, productId, quantity });
  }
}

module.exports = AddToCart;
