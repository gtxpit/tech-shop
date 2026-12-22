document.addEventListener("DOMContentLoaded", () => {
  const input = document.querySelector(".name");
  const result = document.querySelector(".result");
  const saveBtn = document.getElementById("saveBtn");
  const settingsBlock = document.querySelector(".settings");
  const renameBtn = document.querySelector(".rename");
  const savedName = localStorage.getItem("userName");

  if (savedName) {
    result.textContent = `Привет, ${savedName}!`;
    input.value = savedName;
    settingsBlock.style.display = "none";
    renameBtn.style.display = "inline-block";
  }

  renameBtn.addEventListener("click", () => {
    settingsBlock.style.display = "flex";
    renameBtn.style.display = "none";
    input.focus();
  });

  saveBtn.addEventListener("click", () => {
    if (input.value.trim() === "") return alert("Введи имя!");
    localStorage.setItem("userName", input.value);
    result.textContent = `Привет, ${input.value}!`;
    settingsBlock.style.display = "none";
    renameBtn.style.display = "inline-block";
  });
});

const input = document.querySelector("input");
const btn = document.querySelector("#saveBtn");

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    btn.click();
  }
});

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    window.location.href = "/";
  });
}

const userId = localStorage.getItem("userId");

if (logoutBtn && !userId) {
  logoutBtn.style.display = "none";
}

if (userId) {
  fetch(`/api/users/${userId}`)
    .then((r) => r.json())
    .then((user) => {
      if (user.is_admin) {
        const adminLink = document.getElementById("adminLink");
        if (adminLink) adminLink.style.display = "inline-block";
      }
    });
}


