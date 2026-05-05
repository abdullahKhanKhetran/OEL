const IProductRepository = require('../../domain/repositories/IProductRepository');
const Product = require('../../domain/entities/Product');
const db = require('../database/postgres');

class PgProductRepository extends IProductRepository {
  async create({ userId, name, price }) {
    const { rows } = await db.query(
      `INSERT INTO products (user_id, name, price)
       VALUES ($1, $2, $3)
       RETURNING id, user_id, name, price, created_at`,
      [userId, name, price]
    );
    return this._toEntity(rows[0]);
  }

  async findById(id) {
    const { rows } = await db.query(
      'SELECT id, user_id, name, price, created_at FROM products WHERE id = $1',
      [id]
    );
    return rows[0] ? this._toEntity(rows[0]) : null;
  }

  async findByUserId(userId) {
    const { rows } = await db.query(
      'SELECT id, user_id, name, price, created_at FROM products WHERE user_id = $1 ORDER BY id',
      [userId]
    );
    return rows.map(this._toEntity);
  }

  _toEntity(row) {
    return new Product({
      id: row.id,
      userId: row.user_id,
      name: row.name,
      price: row.price,
      createdAt: row.created_at,
    });
  }
}

module.exports = PgProductRepository;
