
const ScheduleException = require("../models/ScheduleException");
const mapScheduleException = require("../helpers/mapScheduleExceptions");
async function getScheduleException() {
	const exceptions = await ScheduleException.find()
	if(exceptions.length === 0) {
		return []
	}
	return mapScheduleException(exceptions)
}

async function createScheduleException() {
	return await ScheduleException.create({
		date: '2027-01-01',
		isDayOff: true,
		startTime: '00:00:00',
		endTime: '23:59:59',
	})
}

module.exports = { createScheduleException,getScheduleException }
