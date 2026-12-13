'use strict';

const { randomUUID } = require('crypto');

const COUNTRIES = ['مصر'];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const [rows] = await queryInterface.sequelize.query('SELECT name FROM countries');
    const existing = new Set(rows.map((row) => row.name));
    const now = new Date();
    const missing = COUNTRIES.filter((name) => !existing.has(name)).map((name) => ({
      id: randomUUID(),
      name,
      created_at: now,
      updated_at: now,
    }));

    if (missing.length) await queryInterface.bulkInsert('countries', missing);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('countries', { name: COUNTRIES });
  },
};
