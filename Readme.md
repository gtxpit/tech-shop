# Tech-Shop

Интернет-магазин бытовой техники. Курсовой проект по специальности 09.02.07.

## Стек

- Node.js, Express
- PostgreSQL (Neon)
- HTML, CSS, JavaScript
- Playwright (E2E)
- GitHub Actions (CI/CD)
- Layero (деплой)

## Функционал

- Регистрация и вход (bcrypt)
- Каталог товаров
- Страница товара
- Корзина (localStorage)
- Личный кабинет
- Админ-панель
- Кеширование (localStorage)
- Тёмная тема

## Безопасность

- Пароли хешируются через `bcrypt`
- SQL-запросы параметризованы (`$1`, `$2`) — защита от инъекций
- Вывод данных через `textContent` / `createElement` — защита от XSS
- Секреты в `.env`
- Удаление товара: проверка на автора или админа

## Запуск

```bash
npm install
npm run dev
