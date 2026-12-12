const t = require('../lang/ar');

const home = (req, res) => res.render('pages/home', { title: t.nav.home });

// Temporary page until each section is built
const placeholder = (key) => (req, res) => res.render('pages/placeholder', { title: t.nav[key] });

module.exports = { home, placeholder };
