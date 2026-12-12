'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('customers', {
      id: { type: Sequelize.UUID, primaryKey: true, allowNull: false },
      name: { type: Sequelize.STRING, allowNull: false },
      phone: { type: Sequelize.STRING(30), allowNull: false },
      address: { type: Sequelize.STRING, allowNull: false },
      governorate_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'governorates', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      country_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'countries', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      identifier_number: { type: Sequelize.STRING(50), allowNull: false, unique: true },
      identifier_begin_date: { type: Sequelize.DATEONLY, allowNull: false },
      identifier_expire_date: { type: Sequelize.DATEONLY, allowNull: false },
      image: { type: Sequelize.STRING, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('customers');
  },
};
