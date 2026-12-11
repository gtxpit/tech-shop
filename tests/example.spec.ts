import { test, expect } from "@playwright/test";

test("Полный тест профиля: вход, добавление, смена имени, удаление", async ({
  page,
}) => {
  const uniqueEmail = `profile_test_${Date.now()}@mail.ru`;
  const password = "testpassword123";
  const productName = `Тестовый Товар ${Date.now()}`;
  const newName = "Новое Имя";

  await page.goto("/html/registration.html");
  await page.getByPlaceholder("Имя").fill("Старое Имя");
  await page.getByPlaceholder("Email").fill(uniqueEmail);
  await page.getByPlaceholder("Пароль").fill(password);

  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Зарегистрироваться" }).click();

  await page.goto("/html/login.html");
  await page.getByPlaceholder("Email").fill(uniqueEmail);
  await page.getByPlaceholder("Пароль").fill(password);

  await page.getByRole("button", { name: "Войти" }).click();
  await page.waitForURL("http://localhost:3000/");

  await page.goto("/html/profile.html");
  await page.waitForLoadState("networkidle");

  await page.locator(".name").fill("Старое Имя");
  await page.getByRole("button", { name: "Сохранить" }).click();
  await page.waitForTimeout(500);

  await page.locator(".title").fill(productName);
  await page.locator(".price").fill("9999");
  await page.locator(".description").fill("Это тестовое описание товара");

  await page.locator(".image").setInputFiles({
    name: "test.png",
    mimeType: "image/png",
    buffer: Buffer.from("fake image data"),
  });

  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Добавить товар" }).click();
  await page.waitForLoadState("networkidle");

  const productCard = page.locator(".item", { hasText: productName });
  await expect(productCard).toBeVisible();

  await page.locator(".rename").click();
  await page.locator(".name").fill(newName);
  await page.getByRole("button", { name: "Сохранить" }).click();

  const greeting = page.locator(".result");
  await expect(greeting).toContainText(newName);

  const checkbox = productCard.locator(".check");

  page.once("dialog", (dialog) => dialog.accept());
  await checkbox.click();

  await expect(productCard).not.toBeVisible();
});
