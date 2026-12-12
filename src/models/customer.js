'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Customer extends Model {
    static associate(models) {
      this.belongsTo(models.Governorate, { foreignKey: 'governorateId', as: 'governorate' });
      this.belongsTo(models.Country, { foreignKey: 'countryId', as: 'country' });
      this.hasMany(models.CustomerDiscount, { foreignKey: 'customerId', as: 'discounts' });
    }
  }

  Customer.init(
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: false },
      phone: { type: DataTypes.STRING(30), allowNull: false },
      address: { type: DataTypes.STRING, allowNull: false },
      governorateId: { type: DataTypes.UUID, allowNull: false },
      countryId: { type: DataTypes.UUID, allowNull: false },
      identifierNumber: { type: DataTypes.STRING(50), allowNull: false, unique: true },
      identifierBeginDate: { type: DataTypes.DATEONLY, allowNull: false },
      identifierExpireDate: { type: DataTypes.DATEONLY, allowNull: false },
      image: { type: DataTypes.STRING, allowNull: true },
    },
    {
      sequelize,
      modelName: 'Customer',
      tableName: 'customers',
      validate: {
        identifierDatesOrder() {
          if (this.identifierExpireDate <= this.identifierBeginDate) {
            throw new Error('identifierExpireDate must be after identifierBeginDate');
          }
        },
      },
    },
  );

  return Customer;
};
