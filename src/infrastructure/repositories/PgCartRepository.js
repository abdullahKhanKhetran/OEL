const ICartRepository = require('../../domain/repositories/ICartRepository');
const CartItem = require('../../domain/entities/CartItem');
const db = require('../database/postgres');

class PgCartRepository extends ICartRepository {
  async addItem({ userId, productId, quantity }) {
    const { rows } = await db.query(
      `INSERT INTO cart_items (user_id, product_id, quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, product_id)
         DO UPDATE SET quantity = cart_items.quantity + EXCLUDED.quantity
       RETURNING id, user_id, product_id, quantity, created_at`,
      [userId, productId, quantity]
    );
    return this._joinAndFetch(rows[0]);
  }

  async findItem({ userId, productId }) {
    const { rows } = await db.query(
      `SELECT c.id, c.user_id, c.product_id, c.quantity, c.created_at,
              p.name AS product_name, p.price
       FROM cart_items c
       JOIN products p ON p.id = c.product_id
       WHERE c.user_id = $1 AND c.product_id = $2`,
      [userId, productId]
    );
    return rows[0] ? this._toEntity(rows[0]) : null;
  }

  async findByUser(userId) {
    const { rows } = await db.query(
      `SELECT c.id, c.user_id, c.product_id, c.quantity, c.created_at,
              p.name AS product_name, p.price
       FROM cart_items c
       JOIN products p ON p.id = c.product_id
       WHERE c.user_id = $1
       ORDER BY c.id`,
      [userId]
    );
    return rows.map(this._toEntity);
  }

  async updateQuantity({ userId, productId, quantity }) {
    const { rows } = await db.query(
      `UPDATE cart_items SET quantity = $3
       WHERE user_id = $1 AND product_id = $2
       RETURNING id, user_id, product_id, quantity, created_at`,
      [userId, productId, quantity]
    );
    if (!rows[0]) return null;
    return this._joinAndFetch(rows[0]);
  }

  async removeItem({ userId, productId }) {
    const { rowCount } = await db.query(
      'DELETE FROM cart_items WHERE user_id = $1 AND product_id = $2',
      [userId, productId]
    );
    return rowCount > 0;
  }

  async _joinAndFetch(row) {
    const { rows } = await db.query(
      'SELECT name, price FROM products WHERE id = $1',
      [row.product_id]
    );
    const p = rows[0] || {};
    return this._toEntity({ ...row, product_name: p.name, price: p.price });
  }

  _toEntity(row) {
    return new CartItem({
      id: row.id,
      userId: row.user_id,
      productId: row.product_id,
      quantity: row.quantity,
      productName: row.product_name,
      price: row.price,
      createdAt: row.created_at,
    });
  }
}

module.exports = PgCartRepository;
