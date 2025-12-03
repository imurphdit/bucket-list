const { Sequelize, Model, DataTypes } = require('sequelize');
const sequelize = require('../config/sequelizeConfig')

class User extends Model {}
User.init(
  {
    username: DataTypes.STRING,
    email: DataTypes.STRING,
    password_hash: DataTypes.STRING,
    is_admin: DataTypes.BOOLEAN,
    total_points: DataTypes.INTEGER,
  },
  { sequelize, modelName: 'user' },
);

module.exports = User