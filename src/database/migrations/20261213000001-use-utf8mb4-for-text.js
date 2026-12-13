'use strict';

// Makes sure Arabic text can be saved, whatever the server default charset is
const COLUMNS = [
  ['users', 'name'],
  ['countries', 'name'],
  ['governorates', 'name'],
  ['customers', 'name'],
  ['customers', 'address'],
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    for (const [table, column] of COLUMNS) {
      await queryInterface.sequelize.query(
        `ALTER TABLE ${table} MODIFY ${column} VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL`,
      );
    }
  },

  async down() {
    // Nothing to undo: going back to a smaller charset could lose text
  },
};
