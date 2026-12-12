'use strict';

const { randomUUID } = require('crypto');
const { hashPassword } = require('../../utils/password');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    if (process.env.NODE_ENV === 'production' && !process.env.ADMIN_PASSWORD) {
      throw new Error('Set ADMIN_PASSWORD before seeding in production');
    }

    const [existing] = await queryInterface.sequelize.query(
      "SELECT id FROM users WHERE username = 'admin' LIMIT 1",
    );
    if (existing.length) return;

    const now = new Date();
    await queryInterface.bulkInsert('users', [
      {
        id: randomUUID(),
        name: 'Admin',
        username: 'admin',
        email: 'admin@crm.local',
        password: await hashPassword(process.env.ADMIN_PASSWORD || 'admin123456@'),
        created_at: now,
        updated_at: now,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', { username: 'admin' });
  },
};
