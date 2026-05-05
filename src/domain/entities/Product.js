class Product {
  constructor({ id, userId, name, price, createdAt }) {
    this.id = id;
    this.userId = userId;
    this.name = name;
    this.price = price;
    this.createdAt = createdAt;
  }
}

module.exports = Product;
