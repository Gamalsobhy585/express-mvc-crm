'use strict';

const { randomUUID } = require('crypto');

// The 27 governorates of Egypt
const GOVERNORATES = [
  'القاهرة',
  'الجيزة',
  'الإسكندرية',
  'القليوبية',
  'الدقهلية',
  'الشرقية',
  'الغربية',
  'المنوفية',
  'البحيرة',
  'دمياط',
  'بورسعيد',
  'الإسماعيلية',
  'السويس',
  'مطروح',
  'الفيوم',
  'المنيا',
  'أسيوط',
  'سوهاج',
  'قنا',
  'الأقصر',
  'أسوان',
  'كفر الشيخ',
  'بني سويف',
  'البحر الأحمر',
  'الوادي الجديد',
  'شمال سيناء',
  'جنوب سيناء',
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const [countries] = await queryInterface.sequelize.query(
      "SELECT id FROM countries WHERE name = 'مصر' LIMIT 1",
    );
    if (!countries.length) throw new Error('Run the countries seeder first');

    const [rows] = await queryInterface.sequelize.query('SELECT name FROM governorates');
    const existing = new Set(rows.map((row) => row.name));
    const now = new Date();
    const missing = GOVERNORATES.filter((name) => !existing.has(name)).map((name) => ({
      id: randomUUID(),
      name,
      country_id: countries[0].id,
      created_at: now,
      updated_at: now,
    }));

    if (missing.length) await queryInterface.bulkInsert('governorates', missing);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('governorates', { name: GOVERNORATES });
  },
};
