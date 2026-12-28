const APPOINTMENT_STATUS = require('../constants/APPOINTMENT_STATUS');
const generateAppointmentStatus = (status) => {
	const statusIndex = APPOINTMENT_STATUS.findIndex((item) => item === status);
	console.log('statusIndex__4:', statusIndex);
	return APPOINTMENT_STATUS[(statusIndex + 1) % APPOINTMENT_STATUS.length];
};
module.exports = generateAppointmentStatus;
