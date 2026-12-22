import { cache } from "./cache.js";

document.addEventListener("DOMContentLoaded", async () => {
  const id = new URLSearchParams(window.location.search).get("id");

  if (!id) {
    window.location.href = "/";
    return;
  }

  try {
    const product = await cache(`product_${id}`, () =>
      fetch(`/api/products/${id}`).then((res) => res.json()),
    );

    renderProduct(product);
  } catch (error) {
    console.error(error);
    const pTitle = document.getElementById("pTitle");
    if (pTitle) pTitle.textContent = "Товар не найден";
  }
});

function renderProduct(product) {
  const pImage = document.getElementById("pImage");
  const pTitle = document.getElementById("pTitle");
  const pPrice = document.getElementById("pPrice");
  const pDesc = document.getElementById("pDesc");

  if (pImage) pImage.src = product.image || "/no-photo.png";
  if (pTitle) pTitle.textContent = product.title;
  if (pPrice) pPrice.textContent = `${product.price} ₽`;
  if (pDesc) pDesc.textContent = product.description || "Описание отсутствует";

  const buyBtn = document.querySelector(".buy-btn-large");
  buyBtn.addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Товар добавлен в корзину!");
  });
}

function profileClick() {
  const avatar = document.getElementById("avatarBtn");
  if (avatar) {
    avatar.addEventListener("click", () => {
      window.location.href = "../html/profile.html";
    });
  }
}
profileClick();

const btnToCart = document.querySelector(".cart");
btnToCart.addEventListener('click', () => {
  window.location.href = '/html/shop-cart.html'
});