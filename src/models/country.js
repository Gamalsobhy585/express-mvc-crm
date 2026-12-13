'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Country extends Model {
    static associate(models) {
      this.hasMany(models.Governorate, { foreignKey: 'countryId', as: 'governorates' });
      this.hasMany(models.Customer, { foreignKey: 'countryId', as: 'customers' });
    }
  }

  Country.init(
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: false, unique: true },
    },
    {
      sequelize,
      modelName: 'Country',
      tableName: 'countries',
    },
  );

  return Country;
};
