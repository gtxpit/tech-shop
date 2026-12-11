document.addEventListener("DOMContentLoaded", async () => {
  const id = new URLSearchParams(window.location.search).get("id");

  if (!id) {
    window.location.href = "/";
    return;
  }

  try {
    const res = await fetch(`/api/products/${id}`);
    if (!res.ok) throw new Error("Товар не найден");

    const product = await res.json();

    const pImage = document.getElementById("pImage");
    const pTitle = document.getElementById("pTitle");
    const pPrice = document.getElementById("pPrice");
    const pDesc = document.getElementById("pDesc");

    if (pImage) {
      pImage.src = product.image || "/no-photo.png";
    }
    if (pTitle) {
      pTitle.textContent = product.title;
    }
    if (pPrice) {
      pPrice.textContent = `${product.price} ₽`;
    }
    if (pDesc) {
      pDesc.textContent = product.description || "Описание отсутствует";
    }

    const buyBtn = document.querySelector(".buy-btn-large");
    if (buyBtn) {
      buyBtn.addEventListener("click", () => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Товар добавлен в корзину!");
      });
    }
  } catch (error) {
    console.error(error);
    const pTitle = document.getElementById("pTitle");
    if (pTitle) pTitle.textContent = "Товар не найден";
  }
});

function profileClick() {
  const avatar = document.getElementById("avatarBtn");
  if (avatar) {
    avatar.addEventListener("click", () => {
      window.location.href = "../html/profile.html";
    });
  }
}
profileClick();
