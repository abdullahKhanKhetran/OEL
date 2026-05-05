class GetCart {
  constructor({ cartRepository }) {
    this.cartRepository = cartRepository;
  }

  async execute(userId) {
    const items = await this.cartRepository.findByUser(userId);
    const enriched = items.map((i) => ({
      id: i.id,
      productId: i.productId,
      productName: i.productName,
      price: Number(i.price),
      quantity: i.quantity,
      subtotal: Number(i.subtotal),
    }));
    const total = enriched.reduce((sum, i) => sum + i.subtotal, 0);
    return {
      userId: Number(userId),
      items: enriched,
      itemCount: enriched.length,
      total: Number(total.toFixed(2)),
    };
  }
}

module.exports = GetCart;
