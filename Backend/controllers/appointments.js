const Appointments = require('../models/Appointment')
const User = require('../models/User')
const getTotalPriceDuration = require('../services/getTotalPriceDuration')

async function createAppointments(userId, appointmentData) {
	const priceDurationData = await getTotalPriceDuration(appointmentData.services)
	const newAppointment = await Appointments.create({
		...appointmentData,
		user: userId,
		duration: priceDurationData.totalDuration,
		totalCost: priceDurationData.totalCost
	})
	await User.findByIdAndUpdate(userId, {$push: {appointments: newAppointment._id}})
	await newAppointment.populate('user')
	return newAppointment
}

async function getAppointments(date) {
	return Appointments.find({date})
}

module.exports = {getAppointments, createAppointments}
