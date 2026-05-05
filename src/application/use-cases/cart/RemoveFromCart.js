class RemoveFromCart {
  constructor({ cartRepository }) {
    this.cartRepository = cartRepository;
  }

  async execute({ userId, productId }) {
    const removed = await this.cartRepository.removeItem({ userId, productId });
    if (!removed) { const e = new Error('Cart item not found'); e.status = 404; throw e; }
    return { removed: true };
  }
}

module.exports = RemoveFromCart;
