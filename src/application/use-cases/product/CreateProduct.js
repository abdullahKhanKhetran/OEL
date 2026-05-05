class CreateProduct {
  constructor({ productRepository, userRepository }) {
    this.productRepository = productRepository;
    this.userRepository = userRepository;
  }

  async execute({ userId, name, price }) {
    if (!userId || !name || price == null) {
      const err = new Error('userId, name and price are required');
      err.status = 400;
      throw err;
    }
    const user = await this.userRepository.findById(userId);
    if (!user) {
      const err = new Error('User not found');
      err.status = 404;
      throw err;
    }
    return this.productRepository.create({ userId, name, price });
  }
}

module.exports = CreateProduct;
