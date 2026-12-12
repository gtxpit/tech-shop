import express from "express";
import { register, login } from "./routes/auth.js";
import { getProducts, addProduct, deleteProduct } from "./routes/products.js";
import { pool } from "./db.js";
const app = express();
app.use(express.json({ limit: "10mb" }));
app.use(express.static("public"));

app.post("/api/register", register);
app.post("/api/login", login);
app.get("/api/products", getProducts);
app.post("/api/products", addProduct);
app.delete("/api/products/:id", deleteProduct);

app.get("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM "Product" WHERE id = $1', [
      id,
    ]);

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


if (process.env.NODE_ENV !== "production") {
  app.listen(3000, () => console.log("Сервер: http://localhost:3000"));
}


export default app;
