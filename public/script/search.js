export function search(products, renderFn) {
  const searchInput = document.getElementById("searchInput");

  if (!searchInput) {
    return;
  }

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();
    const filtered = query
      ? products.filter((p) => p.title.toLowerCase().includes(query))
      : products;
    renderFn(filtered);
  });
}
