if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

const changeThemeBtn = document.getElementById("changeTheme");

if (changeThemeBtn) {
  changeThemeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });
}
    