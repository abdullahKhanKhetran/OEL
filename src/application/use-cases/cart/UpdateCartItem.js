class UpdateCartItem {
  constructor({ cartRepository }) {
    this.cartRepository = cartRepository;
  }

  async execute({ userId, productId, quantity }) {
    if (quantity == null || quantity < 1) {
      const err = new Error('quantity must be >= 1');
      err.status = 400;
      throw err;
    }
    const updated = await this.cartRepository.updateQuantity({ userId, productId, quantity });
    if (!updated) { const e = new Error('Cart item not found'); e.status = 404; throw e; }
    return updated;
  }
}

module.exports = UpdateCartItem;
