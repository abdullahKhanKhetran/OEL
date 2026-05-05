class ListUserProducts {
  constructor({ productRepository }) {
    this.productRepository = productRepository;
  }

  async execute(userId) {
    return this.productRepository.findByUserId(userId);
  }
}

module.exports = ListUserProducts;
