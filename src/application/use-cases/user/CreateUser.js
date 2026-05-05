class CreateUser {
  constructor({ userRepository }) {
    this.userRepository = userRepository;
  }

  async execute({ name, email }) {
    if (!name || !email) {
      const err = new Error('name and email are required');
      err.status = 400;
      throw err;
    }
    return this.userRepository.create({ name, email });
  }
}

module.exports = CreateUser;
