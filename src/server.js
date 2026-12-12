const app = require('./app');
const { port } = require('./config/app');
const { sequelize } = require('./models');

sequelize
  .authenticate()
  .then(() => {
    app.listen(port, () => console.log(`CRM running on http://localhost:${port}`));
  })
  .catch((error) => {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  });
