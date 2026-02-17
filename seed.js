const { sequelize, User } = require('./models');
const bcrypt = require('bcrypt');

const seed = async () => {
    try {
        await sequelize.sync({ force: false });

        const adminExists = await User.findOne({ where: { email: 'admin@hit.ac.zw' } });
        if (!adminExists) {
            const password = await bcrypt.hash('password', 10);
            await User.create({
                name: 'Admin User',
                email: 'admin@hit.ac.zw',
                password_hash: password,
                role: 'admin'
            });
            console.log('Admin user created');
        }

        const guardExists = await User.findOne({ where: { email: 'guard@hit.ac.zw' } });
        if (!guardExists) {
            const password = await bcrypt.hash('password', 10);
            await User.create({
                name: 'Main Guard',
                email: 'guard@hit.ac.zw',
                password_hash: password,
                role: 'guard'
            });
            console.log('Guard user created');
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit();
    }
};

seed();
