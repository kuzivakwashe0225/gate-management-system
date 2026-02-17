const { Visitor, Op } = require('../models');

// List all visitors
exports.index = async (req, res) => {
    try {
        const visitors = await Visitor.findAll({ order: [['createdAt', 'DESC']] });
        res.render('visitors/index', { title: 'Visitors', visitors });
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Server Error');
        res.redirect('/dashboard');
    }
};

// Show Add Visitor Form
exports.create = (req, res) => {
    res.render('visitors/add', { title: 'Add Visitor' });
};

// Store new visitor
exports.store = async (req, res) => {
    const { full_name, phone, national_id, company } = req.body;
    try {
        await Visitor.create({ full_name, phone, national_id, company });
        req.flash('success_msg', 'Visitor added successfully');
        res.redirect('/visitors');
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Error adding visitor. Phone number might already exist.');
        res.redirect('/visitors/add');
    }
};

// Search Visitors
exports.search = async (req, res) => {
    const { q } = req.query;
    try {
        const visitors = await Visitor.findAll({
            where: {
                [require('sequelize').Op.or]: [
                    { full_name: { [require('sequelize').Op.like]: `%${q}%` } },
                    { phone: { [require('sequelize').Op.like]: `%${q}%` } },
                    { national_id: { [require('sequelize').Op.like]: `%${q}%` } }
                ]
            }
        });
        res.render('visitors/index', { title: 'Search Results', visitors, query: q });
    } catch (err) {
        console.error(err);
        res.redirect('/visitors');
    }
};
