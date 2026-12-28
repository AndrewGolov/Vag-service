const { Schema, model } = require('mongoose');

const AppointmentSchema = new Schema(
	{
		user: { type: Schema.Types.ObjectId, ref: 'User' },
		car: { type: Schema.Types.ObjectId, ref: 'Car' },
		date: { type: String, required: true },
		startTime: { type: String, required: true },
		endTime: { type: String, required: true },
		services: [{ type: Schema.Types.ObjectId, ref: 'work' }],
		totalCost: { type: Number, required: true },
		duration: { type: Number, required: true },
		status: { type: String, enum: ['awaiting', 'confirmed', 'completed', 'cancelled'], default: 'awaiting' },
	},
	{ timestamps: true },
);

const Appointment = model('Appointment', AppointmentSchema);
module.exports = Appointment;
