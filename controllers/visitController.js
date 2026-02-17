const { Visit, Visitor, Gate, User } = require('../models');
const { Op } = require('sequelize');

// Show Check-in Form
exports.getCheckIn = async (req, res) => {
    try {
        const gates = await Gate.findAll();
        // If visitor_id provided in query, fetch it
        let selectedVisitor = null;
        if (req.query.visitor_id) {
            selectedVisitor = await Visitor.findByPk(req.query.visitor_id);
        }
        res.render('visits/checkin', { title: 'Check In', gates, selectedVisitor });
    } catch (err) {
        console.error(err);
        res.redirect('/dashboard');
    }
};

// Handle Check-in
exports.postCheckIn = async (req, res) => {
    const { visitor_id, gate_id } = req.body;
    try {
        // Check if visitor is already checked in
        const activeVisit = await Visit.findOne({
            where: {
                visitorId: visitor_id,
                checked_out_at: null
            }
        });

        if (activeVisit) {
            req.flash('error_msg', 'Visitor is already checked in!');
            return res.redirect('/visits/check-in?visitor_id=' + visitor_id);
        }

        // Generate Pass Code
        const pass_code = 'VIS-' + Math.floor(100000 + Math.random() * 900000);

        await Visit.create({
            visitorId: visitor_id,
            gateId: gate_id,
            userId: req.session.user.id,
            pass_code: pass_code,
            checked_in_at: new Date()
        });

        req.flash('success_msg', 'Visitor checked in successfully. Pass Code: ' + pass_code);
        res.redirect('/dashboard');
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Error checking in visitor');
        res.redirect('/visits/check-in');
    }
};

// Show Check-out Form
exports.getCheckOut = (req, res) => {
    res.render('visits/checkout', { title: 'Check Out' });
};

// Handle Search for Check-out
exports.searchCheckOut = async (req, res) => {
    const { pass_code } = req.query;
    try {
        const visit = await Visit.findOne({
            where: { pass_code, checked_out_at: null },
            include: [Visitor, Gate]
        });

        if (!visit) {
            req.flash('error_msg', 'Invalid or expired Pass Code');
            return res.redirect('/visits/check-out');
        }

        res.render('visits/confirm_checkout', { title: 'Confirm Check Out', visit });
    } catch (err) {
        console.error(err);
        res.redirect('/dashboard');
    }
};

// Process Check-out
exports.processCheckOut = async (req, res) => {
    const { visit_id } = req.body;
    try {
        const visit = await Visit.findByPk(visit_id);
        if (!visit) {
            req.flash('error_msg', 'Visit not found');
            return res.redirect('/dashboard');
        }

        if (visit.checked_out_at) {
            req.flash('error_msg', 'Visitor already checked out');
            return res.redirect('/dashboard');
        }

        visit.checked_out_at = new Date();
        await visit.save();

        req.flash('success_msg', 'Visitor checked out successfully');
        res.redirect('/dashboard');
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Error processing check-out');
        res.redirect('/dashboard');
    }
};
