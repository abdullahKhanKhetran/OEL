class GetCartItem {
  constructor({ cartRepository }) {
    this.cartRepository = cartRepository;
  }

  async execute({ userId, productId }) {
    const item = await this.cartRepository.findItem({ userId, productId });
    if (!item) { const e = new Error('Cart item not found'); e.status = 404; throw e; }
    return {
      ...item,
      subtotal: item.subtotal,
    };
  }
}

module.exports = GetCartItem;
