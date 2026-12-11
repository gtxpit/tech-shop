document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("addProductForm");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const authorId = localStorage.getItem("userId");
      if (!authorId) {
        return alert("Войдите в аккаунт!");
      }

      const file = document.querySelector(".image").files[0];
      const toBase64 = (f) =>
        new Promise((res) => {
          const r = new FileReader();
          r.readAsDataURL(f);
          r.onload = () => res(r.result);
        });

      const image = file ? await toBase64(file) : "";

      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: document.querySelector(".title").value,
          price: Number(document.querySelector(".price").value),
          description: document.querySelector(".description").value,
          image,
          authorId: Number(authorId),
        }),
      });

      if (response.ok) {
        alert("Товар добавлен!");
        window.location.reload();
      }
    });
  }

  async function loadAndDelete() {
    const grid = document.getElementById("myProductsGrid");
    const userId = localStorage.getItem("userId");

    if (!userId) {
      grid.textContent = "Войдите, чтобы увидеть свои товары";
      return;
    }

    const response = await fetch("/api/products");
    const myProducts = (await response.json()).filter(
      (p) => p.authorId === Number(userId),
    );

    if (myProducts.length === 0) {
      grid.textContent = "Вы пока ничего не добавили";
      return;
    }

    myProducts.forEach((product) => {
      const card = document.createElement("div");
      card.className = "item";

      const img = document.createElement("img");
      img.className = "product-image";
      img.src = product.image || "/no-photo.png";
      img.alt = "Товар";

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
        if (e.target.classList.contains("check")) return;
        window.location.href = `/html/product.html?id=${product.id}`;
      });

      grid.appendChild(card);
    });

    document.querySelectorAll(".check").forEach((checkbox) => {
      checkbox.addEventListener("change", async () => {
        if (checkbox.checked) {
          const productId = checkbox.dataset.id;
          const isConfirmed = confirm(
            "Ты уверен, что хочешь удалить этот товар?",
          );

          if (isConfirmed) {
            const res = await fetch(`/api/products/${productId}`, {
              method: "DELETE",
            });
            if (res.ok) {
              checkbox.closest(".item").remove();
            } else {
              alert("Ошибка удаления");
            }
          } else {
            checkbox.checked = false;
          }
        }
      });
    });
  }

  loadAndDelete();
});
