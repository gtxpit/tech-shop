import express from "express";
import { register, login, getUser } from "./routes/auth.js";
import { getProducts, addProduct, deleteProduct } from "./routes/products.js";
import { pool } from "./db.js";

const app = express();
app.use(express.json({ limit: "10mb" }));
app.use(express.static("public"));

app.post("/api/register", register);
app.post("/api/login", login);
app.get("/api/users/:id", getUser);
app.get("/api/products", getProducts);
app.post("/api/products", addProduct);
app.delete("/api/products/:id", deleteProduct);

app.get("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM "Product" WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Товар не найден" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Ошибка сервера" });
  }
});

app.get("/", (req, res) => {
  res.sendFile(process.cwd() + "/public/html/index.html");
});

const PORT = Number(process.env.PORT) || 3000;

if (!process.env.VERCEL) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Сервер: http://0.0.0.0:${PORT}`);
  });
}

export default app;