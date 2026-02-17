const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Gate = sequelize.define('Gate', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    location: {
        type: DataTypes.STRING,
        allowNull: true
    }
});

module.exports = Gate;
