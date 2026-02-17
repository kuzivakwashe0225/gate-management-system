const sequelize = require('../config/database');
const User = require('./User');
const Gate = require('./Gate');
const Visitor = require('./Visitor');
const Visit = require('./Visit');

// Associations
User.hasMany(Visit, { foreignKey: 'userId' });
Visit.belongsTo(User, { foreignKey: 'userId' });

Gate.hasMany(Visit, { foreignKey: 'gateId' });
Visit.belongsTo(Gate, { foreignKey: 'gateId' });

Visitor.hasMany(Visit, { foreignKey: 'visitorId' });
Visit.belongsTo(Visitor, { foreignKey: 'visitorId' });

module.exports = {
    sequelize,
    User,
    Gate,
    Visitor,
    Visit
};
