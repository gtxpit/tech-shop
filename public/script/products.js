import { cache } from "./cache.js";

document.addEventListener("DOMContentLoaded", () => {
  initAddProductForm();
  loadMyProducts();
});

function initAddProductForm() {
  const form = document.getElementById("addProductForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const userId = localStorage.getItem("userId");
    if (!userId) return alert("Войдите в аккаунт!");

    const file = document.querySelector(".image").files[0];
    let image = "";
    if (file) {
      image = await new Promise((res) => {
        const r = new FileReader();
        r.onload = () => res(r.result);
        r.readAsDataURL(file);
      });
    }

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: document.querySelector(".title").value,
        price: Number(document.querySelector(".price").value),
        description: document.querySelector(".description").value,
        image,
        authorId: Number(userId),
      }),
    });

    if (res.ok) {
      alert("Товар добавлен!");
      clearCache(userId);
      window.location.reload();
    }
  });
}

async function loadMyProducts() {
  const grid = document.getElementById("myProductsGrid");
  const userId = localStorage.getItem("userId");

  if (!userId) {
    grid.textContent = "Войдите, чтобы увидеть свои товары";
    return;
  }

  const myProducts = await cache(`myProducts_${userId}`, () =>
    fetch("/api/products")
      .then((r) => r.json())
      .then((all) => all.filter((p) => p.authorId === Number(userId))),
  );

  renderMyProducts(myProducts, userId);
}

function renderMyProducts(products, userId) {
  const grid = document.getElementById("myProductsGrid");
  grid.innerHTML = "";

  if (products.length === 0) {
    grid.textContent = "Вы пока ничего не добавили";
    return;
  }

  products.forEach((product) => {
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

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "check";
    checkbox.dataset.id = product.id;

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(checkbox);

    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("check")) {
        return;
      }
      window.location.href = `/html/product.html?id=${product.id}`;
    });

    checkbox.addEventListener("change", async () => {
      if (!checkbox.checked) {
        return;
      }
      const isConfirmed = confirm("Удалить этот товар?");
      if (!isConfirmed) {
        checkbox.checked = false;
        return;
      }

      const res = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: Number(userId) }),
      });
      if (res.ok) {
        card.remove();
        clearCache(userId);
      }
    });

    grid.appendChild(card);
  });
}

function clearCache(userId) {
  localStorage.removeItem("productsCache");
  localStorage.removeItem(`myProducts_${userId}`);
}
