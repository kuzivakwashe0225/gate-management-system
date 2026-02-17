const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Visitor = require('./Visitor'); // Import for relationships if needed here, but usually done in index/sync
const Gate = require('./Gate');
const User = require('./User');

const Visit = sequelize.define('Visit', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    pass_code: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    checked_in_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    checked_out_at: {
        type: DataTypes.DATE,
        allowNull: true
    }
});

module.exports = Visit;
