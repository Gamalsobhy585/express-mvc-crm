'use strict';

const { Model } = require('sequelize');
const hashUserPassword = require('./hooks/hashPassword');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      this.hasMany(models.CustomerDiscount, { foreignKey: 'createdBy', as: 'createdDiscounts' });
      this.hasMany(models.CustomerDiscount, { foreignKey: 'updatedBy', as: 'updatedDiscounts' });
    }
  }

  User.init(
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: false },
      username: { type: DataTypes.STRING(50), allowNull: false, unique: true },
      email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
      password: { type: DataTypes.STRING, allowNull: false },
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'users',
      // Keep the password hash out of normal queries
      defaultScope: { attributes: { exclude: ['password'] } },
      scopes: { withPassword: { attributes: {} } },
      hooks: { beforeSave: hashUserPassword },
    },
  );

  return User;
};
