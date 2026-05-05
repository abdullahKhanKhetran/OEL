class IProductRepository {
  async create(product) { throw new Error('Not implemented'); }
  async findById(id) { throw new Error('Not implemented'); }
  async findByUserId(userId) { throw new Error('Not implemented'); }
}

module.exports = IProductRepository;
