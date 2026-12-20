import { pool } from "../db.js";

export const getProducts = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM "Product" ORDER BY id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Ошибка сервера" });
  }
};

export const addProduct = async (req, res) => {
  try {
    const { title, price, image, authorId, description } = req.body;
    const result = await pool.query(
      'INSERT INTO "Product" (title, price, image, "authorId", description) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [title, price, image, authorId, description],
    );
    res.status(201).json({ success: true, id: result.rows[0].id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Ошибка сервера" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    const userRes = await pool.query(
      'SELECT is_admin FROM "User" WHERE id = $1',
      [userId],
    );
    const isAdmin = userRes.rows[0]?.is_admin;

    if (!isAdmin) {
      const prodRes = await pool.query(
        'SELECT "authorId" FROM "Product" WHERE id = $1',
        [id],
      );
      const authorId = prodRes.rows[0]?.authorId;

      if (authorId !== Number(userId)) {
        return res.status(403).json({ error: "Нельзя удалить чужой товар" });
      }
    }

    await pool.query('DELETE FROM "Product" WHERE id = $1', [id]);
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Ошибка сервера" });
  }
};
