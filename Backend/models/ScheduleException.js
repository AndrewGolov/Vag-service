const {Schema, model} = require('mongoose')
const {string} = require("yargs");

const ScheduleExceptionSchema = new Schema({
	date: {type: String, required: true, unique: true},
	isDayOff: {type: Boolean, default: false},
	startAt: {
		type: String,
		required: true,
	},
	endAt: {
		type: String,
		required: true,
	}

})

const ScheduleException = model('Schedule_exception', ScheduleExceptionSchema)
module.exports = ScheduleException
