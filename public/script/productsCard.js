document.addEventListener("DOMContentLoaded", async () => {
  const id = new URLSearchParams(window.location.search).get("id");

  if (!id) {
    window.location.href = "/";
    return;
  }

  try {
    const res = await fetch(`/api/products/${id}`);

    if (!res.ok) {
      throw new Error("Товар не найден");
    }

    const product = await res.json();

    document.getElementById("pImage").src = product.image || "/no-photo.png";
    document.getElementById("pTitle").textContent = product.title;
    document.title = product.title;
    document.getElementById("pPrice").textContent = `${product.price} ₽`;
    document.getElementById("pDesc").textContent =
      product.description || "Описание отсутствует";
  } catch (error) {
    console.error(error);
    document.getElementById("pTitle").textContent = "Товар не найден";
    document.getElementById("pPrice").textContent = "";
  }
});
