const express = require('express');
const auth = require('../middleware/authenticated');
const hasRole = require('../middleware/hasRole');
const ROLES = require('../constants/ROLES');
const router = express.Router({ mergeParams: true });

const { getAppointments } = require('../controllers/appointments');

router.get('/client_appointments', auth, hasRole([ROLES.MANAGER, ROLES.ADMIN]), async (req, res) => {
	console.log(req.user);
	try {
		const appData = await getAppointments();
		res.send({ error: null, appointmentData: appData });
	} catch (e) {
		console.log(e);
		res.status(e.status).json({ error: e.message });
	}
});

module.exports = router;
