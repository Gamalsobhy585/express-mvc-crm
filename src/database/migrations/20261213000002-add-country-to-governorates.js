'use strict';

const { randomUUID } = require('crypto');

const CONSTRAINT = 'governorates_country_id_fk';

// Governorates added before this migration all belong to Egypt
async function assignExistingToEgypt(queryInterface) {
  const run = (sql, replacements) => queryInterface.sequelize.query(sql, { replacements });

  const [governorates] = await run('SELECT id FROM governorates LIMIT 1');
  if (!governorates.length) return;

  let [countries] = await run("SELECT id FROM countries WHERE name = 'مصر' LIMIT 1");
  if (!countries.length) {
    countries = [{ id: randomUUID() }];
    await run("INSERT INTO countries (id, name, created_at, updated_at) VALUES (:id, 'مصر', NOW(), NOW())", countries[0]);
  }

  await run('UPDATE governorates SET country_id = :id', { id: countries[0].id });
}

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('governorates', 'country_id', {
      type: Sequelize.UUID,
      allowNull: true,
      after: 'name',
    });
    await assignExistingToEgypt(queryInterface);
    await queryInterface.changeColumn('governorates', 'country_id', {
      type: Sequelize.UUID,
      allowNull: false,
    });
    await queryInterface.addConstraint('governorates', {
      type: 'foreign key',
      name: CONSTRAINT,
      fields: ['country_id'],
      references: { table: 'countries', field: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeConstraint('governorates', CONSTRAINT);
    await queryInterface.removeColumn('governorates', 'country_id');
  },
};
