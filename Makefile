bd:
	docker exec -it testprisma-postgres-1 psql -U postgres -d shop_db

dev:
	npm run dev

lint:
	npx eslint . --fix

test:
	npx playwright test
users:
	docker exec -it testprisma-postgres-1 psql -U postgres -d shop_db -c "SELECT id, email, name FROM \"User\";"

stats:
	docker exec -it testprisma-postgres-1 psql -U postgres -d shop_db -c "SELECT u.name, COUNT(p.id) as products FROM \"User\" u LEFT JOIN \"Product\" p ON u.id = p.\"authorId\" GROUP BY u.name;"