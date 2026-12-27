const Appointments = require('../models/Appointment')
const ServiceComplexModel = require('../models/ServiceComplexModel')
const User = require('../models/User')
const getTotalPriceDuration = require('../services/getTotalPriceDuration')

async function createAppointments(userId, appointmentData) {
	const complexes = await ServiceComplexModel.find({
		_id: { $in: appointmentData.services },
	});

	const complexIds = complexes.map(({ _id }) => _id.toString());
	const worksListArray = complexes.flatMap(({ serviceList }) => serviceList);
	const individualWorks = appointmentData.services.filter(
		(id) => !complexIds.includes(id.toString()),
	);
	const allWorks = [...individualWorks, ...worksListArray];
	const uniqServiceList = allWorks.filter(
		(id, index, array) =>
			array.findIndex((item) => item.toString() === id.toString()) === index,
	);

	const priceDurationData = await getTotalPriceDuration(uniqServiceList)
	const newAppointment = await Appointments.create({
		...appointmentData,
		services:uniqServiceList,
		user: userId,
		duration: priceDurationData.totalDuration,
		totalCost: priceDurationData.totalCost
	})
	await User.findByIdAndUpdate(userId, {$push: {appointments: newAppointment._id}})
	await newAppointment.populate('user')
	return newAppointment
}

async function getAppointments(date) {
	const filter = date ? {date} : {}
	return await Appointments.find(filter)
		.sort({date: 1, startTime: 1})
		.populate('user')
		.populate('car')
		.populate('services')
}

module.exports = {getAppointments, createAppointments}
