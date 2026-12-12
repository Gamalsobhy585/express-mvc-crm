# express-mvc-crm

## Database setup (development)

1. Install packages: `npm install`
2. Copy `.env.example` to `.env` and set `DB_PASSWORD`
3. Create the database: `npm run db:create`
4. Run migrations: `npm run db:migrate`
5. Create the admin user: `npm run db:seed`
6. Start the app: `npm run dev`, then open http://localhost:3000

Development login: `admin` / `admin123456@`. Change it outside development.

Undo the last migration with `npm run db:rollback`.
