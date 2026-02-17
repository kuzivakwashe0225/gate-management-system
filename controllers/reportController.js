const { Visit, Visitor, Gate, User } = require('../models');
const { Op } = require('sequelize');

// Active Visitors
exports.getActiveVisitors = async (req, res) => {
    try {
        const visits = await Visit.findAll({
            where: { checked_out_at: null },
            include: [Visitor, Gate, User],
            order: [['checked_in_at', 'DESC']]
        });
        res.render('reports/active', { title: 'Active Visitors', visits });
    } catch (err) {
        console.error(err);
        res.redirect('/dashboard');
    }
};

// Daily Log
exports.getDailyLog = async (req, res) => {
    try {
        const { date, gate_id } = req.query;
        let where = {};

        // Default to today if no date provided
        const queryDate = date ? new Date(date) : new Date();
        const startOfDay = new Date(queryDate.setHours(0, 0, 0, 0));
        const endOfDay = new Date(queryDate.setHours(23, 59, 59, 999));

        where.checked_in_at = {
            [Op.between]: [startOfDay, endOfDay]
        };

        if (gate_id) {
            where.gateId = gate_id;
        }

        const visits = await Visit.findAll({
            where,
            include: [Visitor, Gate, User],
            order: [['checked_in_at', 'ASC']]
        });

        const gates = await Gate.findAll();

        res.render('reports/daily', {
            title: 'Daily Log',
            visits,
            gates,
            date: date || new Date().toISOString().split('T')[0],
            selectedGate: gate_id
        });

    } catch (err) {
        console.error(err);
        res.redirect('/dashboard');
    }
};

// Export CSV
exports.exportCSV = async (req, res) => {
    try {
        const { date, gate_id } = req.query;
        let where = {};

        const queryDate = date ? new Date(date) : new Date();
        const startOfDay = new Date(queryDate.setHours(0, 0, 0, 0));
        const endOfDay = new Date(queryDate.setHours(23, 59, 59, 999));

        where.checked_in_at = {
            [Op.between]: [startOfDay, endOfDay]
        };

        if (gate_id) {
            where.gateId = gate_id;
        }

        const visits = await Visit.findAll({
            where,
            include: [Visitor, Gate, User],
            order: [['checked_in_at', 'ASC']]
        });

        // Header
        let csv = 'ID,Visitor Name,Visitor Phone,Gate,Entered By,Check In,Check Out\n';

        visits.forEach(visit => {
            const checkOut = visit.checked_out_at ? new Date(visit.checked_out_at).toLocaleString() : 'Active';
            csv += `${visit.id},"${visit.Visitor.full_name}","${visit.Visitor.phone}","${visit.Gate.name}","${visit.User.name}","${new Date(visit.checked_in_at).toLocaleString()}","${checkOut}"\n`;
        });

        res.header('Content-Type', 'text/csv');
        res.attachment(`daily_log_${date || 'today'}.csv`);
        res.send(csv);

    } catch (err) {
        console.error(err);
        res.redirect('/reports/daily');
    }
};
