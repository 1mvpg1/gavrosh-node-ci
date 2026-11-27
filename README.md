# Node.js, PostgreSQL і Docker CI/CD

Застосунок працює з PostgreSQL через Docker Compose. Push у `main` запускає збірку, публікацію образу з тегами коміту та `main`, а також деплой на EC2.

## Локальний запуск

Скопіюйте `.env.example` у `.env`, задайте пароль `POSTGRES_PASSWORD` і виконайте:

```sh
docker compose up --build -d
docker compose logs app
curl http://127.0.0.1:3000/
```

`docker compose down` зупиняє сервіси, зберігаючи том бази. Не додавайте `-v`, якщо дані потрібні.

## Деплой

GitHub Actions використовує секрети `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`, `EC2_HOST`, `EC2_USER`, `EC2_SSH_KEY_B64`. Пароль PostgreSQL генерується на сервері при першому запуску. SSH-відбиток сервера перевіряється перед підключенням. Застосунок доступний лише на сервері через порт 3000.

```sh
docker build -t 1mvpg1/nodeapp:$(git rev-parse --short=7 HEAD) .
```
