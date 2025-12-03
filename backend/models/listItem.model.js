const { Sequelize, Model, DataTypes } = require('sequelize');
const sequelize = require('../config/sequelizeConfig')

class listItem extends Model {}
listItem.init(
  {
    title: DataTypes.STRING,
    description: DataTypes.STRING,
    points: DataTypes.INTEGER,
    is_completed: DataTypes.BOOLEAN,
    completed_by: DataTypes.STRING,
    completed_on: DataTypes.DATE,
  },
  { sequelize, modelName: 'listItem' },
);

module.exports = listItem