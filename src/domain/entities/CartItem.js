class CartItem {
  constructor({ id, userId, productId, quantity, productName, price, createdAt }) {
    this.id = id;
    this.userId = userId;
    this.productId = productId;
    this.quantity = quantity;
    this.productName = productName;
    this.price = price;
    this.createdAt = createdAt;
  }

  get subtotal() {
    return Number(this.price) * Number(this.quantity);
  }
}

module.exports = CartItem;
