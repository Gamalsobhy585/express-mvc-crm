# express-mvc-crm

## Database setup (development)

1. Install packages: `npm install`
2. Copy `.env.example` to `.env` and set `DB_PASSWORD`
3. Create the database: `npm run db:create`
4. Run migrations: `npm run db:migrate`

Undo the last migration with `npm run db:rollback`.
