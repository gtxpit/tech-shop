import { search } from "./search.js";

document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.getElementById("allProductsGrid");
  const userId = localStorage.getItem("userId");

  if (!userId) {
    window.location.href = "/";
    return;
  }

  const userRes = await fetch(`/api/users/${userId}`);
  const user = await userRes.json();
  if (!user.is_admin) {
    window.location.href = "/";
    return;
  }

  const res = await fetch("/api/products");
  const products = await res.json();

  renderAdmin(products);
  search(products, renderAdmin);

  function renderAdmin(list) {
    grid.innerHTML = "";

    list.forEach((product) => {
      const card = document.createElement("div");
      card.className = "item";

      const img = document.createElement("img");
      img.className = "product-image";
      img.src = product.image || "/no-photo.png";

      const title = document.createElement("h3");
      title.className = "product-title";
      title.textContent = product.title;

      const price = document.createElement("p");
      price.className = "product-price";
      price.textContent = `${product.price} ₽`;

      const delBtn = document.createElement("button");
      delBtn.textContent = "Удалить";
      delBtn.className = "buy-btn";

      delBtn.addEventListener("click", async () => {
        const ok = confirm("Удалить товар?");
        if (!ok) return;

        const delRes = await fetch(`/api/products/${product.id}`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: Number(userId) }),
        });

        if (delRes.ok) {
          card.remove();
          localStorage.removeItem("productsCache");
          localStorage.removeItem("productsCache_time");
        } else {
          alert("Ошибка удаления");
        }
      });

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(price);
      card.appendChild(delBtn);

      card.addEventListener("click", (e) => {
        if (e.target.classList.contains("buy-btn")) return;
        window.location.href = `/html/product.html?id=${product.id}`;
      });

      grid.appendChild(card);
    });

    let totalPrice = 0;
    list.forEach((p) => {
      totalPrice += p.price;
    });
    document.getElementById("statProducts").textContent = list.length;
    document.getElementById("statTotal").textContent = `${totalPrice} ₽`;
  }
});
