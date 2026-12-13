import { cache } from "./cache.js";

async function fetchCard() {
  const grid = document.querySelector(".grid");
  const template = document.getElementById("productTemplate");

  try {
    const products = await cache("productsCache", () =>
      fetch("/api/products").then((response) => response.json())
    );

    render(products);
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

      card.addEventListener("click", (e) => {
        if (e.target.classList.contains("buy-btn")) return;
        window.location.href = `/html/product.html?id=${product.id}`;
      });

      grid.appendChild(card);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  fetchCard();

  const userId = localStorage.getItem("userId");
  const loginLink = document.querySelector(".mini-profile .button"); // Наша кнопка "Войти"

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