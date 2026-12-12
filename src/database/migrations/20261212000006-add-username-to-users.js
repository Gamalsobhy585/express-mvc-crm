'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'username', {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true,
      after: 'name',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('users', 'username');
  },
};
