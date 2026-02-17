const bcrypt = require('bcrypt');
const { User } = require('../models');

// Show Login Page
exports.getLogin = (req, res) => {
    res.render('login', { title: 'Login' });
};

// Handle Login
exports.postLogin = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ where: { email } });
        if (!user) {
            req.flash('error_msg', 'Email not registered');
            return res.redirect('/auth/login');
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (isMatch) {
            console.log("Password matched for user:", user.email);
            // Create session
            req.session.user = {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            };
            req.flash('success_msg', 'You are now logged in');
            return res.redirect('/dashboard');
        } else {
            req.flash('error_msg', 'Password incorrect');
            return res.redirect('/auth/login');
        }
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'An error occurred during login');
        res.redirect('/auth/login');
    }
};

// Handle Logout
exports.logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) throw err;
        res.redirect('/auth/login');
    });
};
