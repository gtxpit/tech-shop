document.addEventListener("DOMContentLoaded", async () => {
  const id = new URLSearchParams(window.location.search).get("id");

  if (!id) {
    window.location.href = "/";
    return;
  }

  const cached = getCachedProduct(id);
  if (cached) {
    renderProduct(cached);
    return;
  }

  try {
    const res = await fetch(`/api/products/${id}`);
    if (!res.ok) {
      throw new Error("Товар не найден");
    }

    const product = await res.json();

    cacheProduct(id, product);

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
  if (buyBtn) {
    buyBtn.addEventListener("click", () => {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Товар добавлен в корзину!");
    });
  }
}

export function cacheProduct(id, product) {
  localStorage.setItem(`product_${id}`, JSON.stringify(product));
  localStorage.setItem(`product_${id}_time`, Date.now());
}

export function getCachedProduct(id) {
  const cached = localStorage.getItem(`product_${id}`);
  const cacheTime = localStorage.getItem(`product_${id}_time`);

  if (!cached || !cacheTime) {
    return null;
  }
  if (Date.now() - Number(cacheTime) > 5 * 60 * 1000) {
    return null;
  }

  return JSON.parse(cached);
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
