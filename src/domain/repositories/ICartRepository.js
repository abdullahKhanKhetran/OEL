class ICartRepository {
  async addItem({ userId, productId, quantity }) { throw new Error('Not implemented'); }
  async findItem({ userId, productId }) { throw new Error('Not implemented'); }
  async findByUser(userId) { throw new Error('Not implemented'); }
  async updateQuantity({ userId, productId, quantity }) { throw new Error('Not implemented'); }
  async removeItem({ userId, productId }) { throw new Error('Not implemented'); }
}

module.exports = ICartRepository;
