const Appointments = require('../models/Appointment')

async function getAppointments(date) {
	return Appointments.find({date})
}

module.exports = {getAppointments}
