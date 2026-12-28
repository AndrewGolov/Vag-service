const express = require('express');
const auth = require('../middleware/authenticated');
const hasRole = require('../middleware/hasRole');
const ROLES = require('../constants/ROLES');
const router = express.Router({ mergeParams: true });

const { getAppointments, updateAppointmentStatus } = require('../controllers/appointments');

router.get('/client_appointments', auth, hasRole([ROLES.MANAGER, ROLES.ADMIN]), async (req, res) => {
	try {
		const appData = await getAppointments();
		res.send({ error: null, appointmentData: appData });
	} catch (e) {
		console.log(e);
		res.status(400).json({ error: e.message });
	}
});

router.patch('/edit_appointment/:id', auth, hasRole([ROLES.MANAGER, ROLES.ADMIN]), async (req, res) => {
	try {
		const updatedAppData = await updateAppointmentStatus(req.params.id, { status: req.body.status });
		console.log('Обновленнные данные обработчика:', updatedAppData);
		res.send({ error: null, appointmentData: updatedAppData });
	} catch (e) {
		console.log(e.message, e.code);
		res.status(500).json({ error: 'Не удалось изменить статус записи' });
	}
});

module.exports = router;
