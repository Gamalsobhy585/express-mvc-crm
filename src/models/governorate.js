'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Governorate extends Model {
    static associate(models) {
      this.belongsTo(models.Country, { foreignKey: 'countryId', as: 'country' });
      this.hasMany(models.Customer, { foreignKey: 'governorateId', as: 'customers' });
    }
  }

  Governorate.init(
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: false, unique: true },
      countryId: { type: DataTypes.UUID, allowNull: false },
    },
    {
      sequelize,
      modelName: 'Governorate',
      tableName: 'governorates',
    },
  );

  return Governorate;
};
