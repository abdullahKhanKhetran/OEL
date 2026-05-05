const IUserRepository = require('../../domain/repositories/IUserRepository');
const User = require('../../domain/entities/User');
const db = require('../database/postgres');

class PgUserRepository extends IUserRepository {
  async findAll() {
    const { rows } = await db.query(
      'SELECT id, name, email, created_at FROM users ORDER BY id'
    );
    return rows.map(this._toEntity);
  }

  async findById(id) {
    const { rows } = await db.query(
      'SELECT id, name, email, created_at FROM users WHERE id = $1',
      [id]
    );
    return rows[0] ? this._toEntity(rows[0]) : null;
  }

  async create({ name, email }) {
    const { rows } = await db.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email, created_at',
      [name, email]
    );
    return this._toEntity(rows[0]);
  }

  _toEntity(row) {
    return new User({
      id: row.id,
      name: row.name,
      email: row.email,
      createdAt: row.created_at,
    });
  }
}

module.exports = PgUserRepository;
