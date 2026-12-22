import { cache } from "./cache.js";
import { search } from "./search.js";

async function fetchCard() {
  const grid = document.querySelector(".grid");
  const template = document.getElementById("productTemplate");

  let cartMap = new Map();
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  cart.forEach((item) => cartMap.set(item.id, item));

  try {
    const products = await cache("productsCache", () =>
      fetch("/api/products").then((response) => response.json()),
    );
    render(products);
    search(products, render);
  } catch (error) {
    console.error("Ошибка:", error);
  }

  function render(products) {
    grid.innerHTML = "";

    products.forEach((product) => {
      const card = template.cloneNode(true);
      card.removeAttribute("id");
      card.style.display = "flex";

      card.querySelector(".product-title").textContent = product.title;
      card.querySelector(".product-price").textContent = `${product.price} ₽`;

      const img = card.querySelector(".product-image");
      img.src = product.image || "/no-photo.png";

      const buyBtn = card.querySelector(".buy-btn");
      const cartItem = cartMap.get(product.id);

      if (cartItem) {
        buyBtn.style.display = "none";

        const controls = document.createElement("div");
        controls.className = "qty-controls";

        const minus = document.createElement("button");
        minus.className = "qty-btn";
        minus.textContent = "−";
        minus.addEventListener("click", (e) => {
          e.stopPropagation();
          changeQty(product, -1);
        });

        const count = document.createElement("span");
        count.textContent = cartItem.quantity;

        const plus = document.createElement("button");
        plus.className = "qty-btn";
        plus.textContent = "+";
        plus.addEventListener("click", (e) => {
          e.stopPropagation();
          changeQty(product, 1);
        });

        controls.appendChild(minus);
        controls.appendChild(count);
        controls.appendChild(plus);
        card.appendChild(controls);
      } else {
        buyBtn.textContent = "Купить";
      }

      buyBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        changeQty(product, 1);
      });

      card.addEventListener("click", (e) => {
        if (
          e.target.classList.contains("buy-btn") ||
          e.target.classList.contains("qty-btn")
        )
          return;
        window.location.href = `/html/product.html?id=${product.id}`;
      });

      grid.appendChild(card);
    });
  }
}

function changeQty(product, delta) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity = (existing.quantity || 1) + delta;
    if (existing.quantity <= 0) {
      cart = cart.filter((item) => item.id !== product.id);
    }
  } else if (delta > 0) {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.reload();
}

document.addEventListener("DOMContentLoaded", () => {
  fetchCard();

  const userId = localStorage.getItem("userId");
  const loginLink = document.querySelector(".mini-profile .button");

  if (userId && loginLink) {
    loginLink.style.display = "none";
  }

  const avatar = document.getElementById("avatarBtn");
  if (avatar) {
    avatar.addEventListener("click", () => {
      window.location.href = "../html/profile.html";
    });
  }
});
