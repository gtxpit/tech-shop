db:
	sudo -u postgres psql -d shop_db

dev:
	npm run dev

lint:
	npx eslint . --fix

test:
	npx playwright test

products:
	sudo -u postgres psql -d shop_db -c "SELECT id, title, price FROM \"Product\";"

users:
	sudo -u postgres psql -d shop_db -c "SELECT id, email, name FROM \"User\";"

clean-test-users:
	sudo -u postgres psql -d shop_db -c "DELETE FROM \"User\" WHERE email LIKE 'profile_test_%';"

passwords:
	sudo -u postgres psql -d shop_db -c "SELECT id, email, password FROM \"User\";"