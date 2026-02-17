const request = require('supertest');
const express = require('express');
const session = require('express-session');
const { sequelize, User, Visitor, Visit, Gate } = require('../models');

// Mock App Setup (Simplified for testing without full server.js overhead)
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({ secret: 'test', resave: false, saveUninitialized: false }));
app.use((req, res, next) => {
    req.flash = () => []; // Mock flash
    res.locals.success_msg = [];
    res.locals.error_msg = [];
    res.locals.error = [];
    res.locals.user = req.session.user || null;
    next();
});
app.set('view engine', 'ejs');

// Import Routes
app.use('/auth', require('../routes/auth'));
app.use('/visitors', require('../routes/visitors'));
app.use('/visits', require('../routes/visits'));

// Setup/Teardown
beforeAll(async () => {
    await sequelize.sync({ force: true });
});

afterAll(async () => {
    await sequelize.close();
});

describe('System Tests', () => {
    let agent = request.agent(app); // Maintains session cookie

    // 1. Auth Tests
    describe('Authentication', () => {
        test('Should register admin user during seed (simulated)', async () => {
            const bcrypt = require('bcrypt');
            const password = await bcrypt.hash('password', 10);
            await User.create({
                name: 'Admin',
                email: 'admin@hit.ac.zw',
                password_hash: password,
                role: 'admin'
            });
            const user = await User.findOne({ where: { email: 'admin@hit.ac.zw' } });
            expect(user).toBeTruthy();
        });

        test('Should login successfully', async () => {
            const res = await agent
                .post('/auth/login')
                .send({ email: 'admin@hit.ac.zw', password: 'password' });

            expect(res.statusCode).toBe(302); // Redirect to dashboard
            expect(res.headers.location).toBe('/dashboard');
        });
    });

    // 2. Visitor Tests
    describe('Visitor Management', () => {
        test('Should add a new visitor', async () => {
            const res = await agent
                .post('/visitors')
                .send({
                    full_name: 'John Doe',
                    phone: '0771234567',
                    national_id: '12345',
                    company: 'Tech Corp'
                });

            expect(res.statusCode).toBe(302);
            const visitor = await Visitor.findOne({ where: { phone: '0771234567' } });
            expect(visitor).toBeTruthy();
            expect(visitor.full_name).toBe('John Doe');
        });
    });

    // 3. Visit Tests
    describe('Visit Management', () => {
        let gateId;
        let visitorId;

        beforeAll(async () => {
            const gate = await Gate.create({ name: 'Main Gate', location: 'Entrance' });
            gateId = gate.id;
            const visitor = await Visitor.findOne({ where: { phone: '0771234567' } });
            visitorId = visitor.id;
        });

        test('Should check-in a visitor', async () => {
            const res = await agent
                .post('/visits/check-in')
                .send({
                    gate_id: gateId,
                    visitor_id: visitorId
                });

            expect(res.statusCode).toBe(302);
            const visit = await Visit.findOne({ where: { visitorId: visitorId, checked_out_at: null } });
            expect(visit).toBeTruthy();
        });

        test('Should not allow double check-in', async () => {
            const res = await agent
                .post('/visits/check-in')
                .send({
                    gate_id: gateId,
                    visitor_id: visitorId
                });

            expect(res.statusCode).toBe(302);
            // Flash message would contain error, we verify via redirect back to check-in
            expect(res.headers.location).toContain('/visits/check-in');
        });

        test('Should check-out a visitor', async () => {
            const visit = await Visit.findOne({ where: { visitorId: visitorId, checked_out_at: null } });

            const res = await agent
                .post('/visits/checkout-confirm')
                .send({ visit_id: visit.id });

            const updatedVisit = await Visit.findByPk(visit.id);
            expect(updatedVisit.checked_out_at).not.toBeNull();
        });
    });
});
