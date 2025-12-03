const { Sequelize, Model, DataTypes } = require('sequelize')
const sequelize = require('../config/sequelizeConfig')

const User = require('./User.model')
const listItem = require('./listItem.model')

listItem.belongsToMany(User, { through: UserListItems })
User.belongsToMany(listItem, { through: UserListItems })

const jake = await User.findOne({ where: { name: 'Jake' } })
console.log(jake)