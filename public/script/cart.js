document.addEventListener("DOMContentLoaded", () => {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    cartItems.textContent = "Корзина пуста";
    if (cartTotal) cartTotal.textContent = "0 ₽";
    return;
  }

  let total = 0;
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    const qty = item.quantity || 1;
    total += item.price * qty;

    const card = document.createElement("div");
    card.className = "cart-item";

    const img = document.createElement("img");
    img.className = "cart-img";
    img.src = item.image || "/no-photo.png";

    const title = document.createElement("p");
    title.textContent = item.title;

    const controls = document.createElement("div");
    controls.className = "qty-controls";

    const minusBtn = document.createElement("button");
    minusBtn.className = "qty-btn";
    minusBtn.textContent = "−";
    minusBtn.addEventListener("click", () => {
      cart[index].quantity = (cart[index].quantity || 1) - 1;
      if (cart[index].quantity <= 0) cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      window.location.reload();
    });

    const qtySpan = document.createElement("span");
    qtySpan.textContent = qty;

    const plusBtn = document.createElement("button");
    plusBtn.className = "qty-btn";
    plusBtn.textContent = "+";
    plusBtn.addEventListener("click", () => {
      cart[index].quantity = (cart[index].quantity || 1) + 1;
      localStorage.setItem("cart", JSON.stringify(cart));
      window.location.reload();
    });

    controls.appendChild(minusBtn);
    controls.appendChild(qtySpan);
    controls.appendChild(plusBtn);

    const price = document.createElement("h3");
    price.textContent = `${item.price * qty} ₽`;

    const delBtn = document.createElement("button");
    delBtn.className = "delete-item-cart";
    delBtn.textContent = "Удалить";
    delBtn.addEventListener("click", () => {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      window.location.reload();
    });

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(controls);
    card.appendChild(price);
    card.appendChild(delBtn);

    cartItems.appendChild(card);
  });

  if (cartTotal) cartTotal.textContent = `${total} ₽`;

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      alert("Заказ оформлен!");
      localStorage.removeItem("cart");
      window.location.reload();
    });
  }
});

const cartBtn = document.querySelector(".cart");
if (cartBtn) {
  cartBtn.addEventListener("click", () => {
    window.location.href = "/html/shop-cart.html";
  });
}

const linkToProfile = document.querySelector("#avatarBtn");

linkToProfile.addEventListener("click", () => {
  window.location.href = "/html/profile.html";
});
