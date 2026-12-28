const Appointments = require('../models/Appointment');
const ServiceComplexModel = require('../models/ServiceComplexModel');
const User = require('../models/User');
const getTotalPriceDuration = require('../services/getTotalPriceDuration');
const generateAppointmentStatus = require('../utils/generateAppointmentStatus');

async function createAppointments(userId, appointmentData) {
	const complexes = await ServiceComplexModel.find({
		_id: { $in: appointmentData.services },
	});

	const complexIds = complexes.map(({ _id }) => _id.toString());
	const worksListArray = complexes.flatMap(({ serviceList }) => serviceList);
	const individualWorks = appointmentData.services.filter((id) => !complexIds.includes(id.toString()));
	const allWorks = [...individualWorks, ...worksListArray];
	const uniqServiceList = allWorks.filter(
		(id, index, array) => array.findIndex((item) => item.toString() === id.toString()) === index,
	);

	const priceDurationData = await getTotalPriceDuration(uniqServiceList);
	const newAppointment = await Appointments.create({
		...appointmentData,
		services: uniqServiceList,
		user: userId,
		duration: priceDurationData.totalDuration,
		totalCost: priceDurationData.totalCost,
	});
	await User.findByIdAndUpdate(userId, { $push: { appointments: newAppointment._id } });
	await newAppointment.populate('user');
	return newAppointment;
}

async function getAppointments(date) {
	const filter = date ? { date } : {};
	return await Appointments.find(filter)
		.sort({ date: 1, startTime: 1 })
		.populate('user')
		.populate('car')
		.populate('services');
}
async function updateAppointmentStatus(id, { status }) {
	console.log('дата обнолвения', status);
	console.log('ID APP', id);
	const appointment = await Appointments.findById(id);
	console.log('Найденная запись:', appointment);
	if (!appointment) {
		throw new Error('Запись не найдена');
	}
	const nextStatus = generateAppointmentStatus(status);
	console.log('Следующий статус:', nextStatus);
	appointment.status = nextStatus;
	return await appointment.save();
}
async function deleteAppointments(id, userId) {
	await Appointments.findByIdAndDelete(id);
	await User.findByIdAndUpdate(userId, { $pull: { appointments: id } });
}

module.exports = { getAppointments, createAppointments, updateAppointmentStatus };
