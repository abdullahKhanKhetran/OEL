class IUserRepository {
  async findAll() { throw new Error('Not implemented'); }
  async findById(id) { throw new Error('Not implemented'); }
  async create(user) { throw new Error('Not implemented'); }
}

module.exports = IUserRepository;
