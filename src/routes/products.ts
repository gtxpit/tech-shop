import type { Request, Response } from "express";
import { pool } from "../db.ts";

export const getProducts = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM "Product" ORDER BY id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Ошибка сервера" });
  }
};

export const addProduct = async (req: Request, res: Response) => {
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

export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  await pool.query('DELETE FROM "Product" WHERE id = $1', [id]);
  res.json({ success: true });
};
