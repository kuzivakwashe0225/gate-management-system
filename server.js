require('dotenv').config();
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');
const methodOverride = require('method-override');
const { sequelize } = require('./models');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// Session Config
app.use(session({
    secret: process.env.SESSION_SECRET || 'hit_gate_system_secret',
    resave: false,
    saveUninitialized: false
}));

app.use(flash());

// Global Variables for Views
app.use((req, res, next) => {
    res.locals.success_msg = req.flash('success_msg');
    res.locals.error_msg = req.flash('error_msg');
    res.locals.error = req.flash('error');
    res.locals.user = req.session.user || null;
    next();
});

// View Engine
app.set('view engine', 'ejs');

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/visitors', require('./routes/visitors'));
app.use('/visits', require('./routes/visits'));
app.use('/reports', require('./routes/reports'));

app.get('/', (req, res) => {
    res.render('index', { title: 'Home' });
});

const { ensureAuthenticated } = require('./middlewares/auth');
app.get('/dashboard', ensureAuthenticated, (req, res) => {
    res.render('dashboard', {
        title: 'Dashboard',
        user: req.session.user
    });
});

// Database Sync & Server Start
sequelize.sync({ force: false }) // Set force: true to reset DB during dev if needed
    .then(() => {
        console.log('Database connected and synced');
        app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
    })
    .catch(err => console.log('Error: ' + err));
