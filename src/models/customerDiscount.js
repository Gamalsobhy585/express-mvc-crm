'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class CustomerDiscount extends Model {
    static associate(models) {
      this.belongsTo(models.Customer, { foreignKey: 'customerId', as: 'customer' });
      this.belongsTo(models.User, { foreignKey: 'createdBy', as: 'creator' });
      this.belongsTo(models.User, { foreignKey: 'updatedBy', as: 'updater' });
    }
  }

  CustomerDiscount.init(
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      customerId: { type: DataTypes.UUID, allowNull: false },
      discountValue: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } },
      discountBeginDate: { type: DataTypes.DATEONLY, allowNull: false },
      discountEndDate: { type: DataTypes.DATEONLY, allowNull: false },
      createdBy: { type: DataTypes.UUID, allowNull: false },
      updatedBy: { type: DataTypes.UUID, allowNull: true },
    },
    {
      sequelize,
      modelName: 'CustomerDiscount',
      tableName: 'customer_discounts',
      validate: {
        discountDatesOrder() {
          if (this.discountEndDate < this.discountBeginDate) {
            throw new Error('discountEndDate cannot be before discountBeginDate');
          }
        },
      },
    },
  );

  return CustomerDiscount;
};
