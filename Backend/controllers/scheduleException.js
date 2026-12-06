
const ScheduleException = require("../models/ScheduleException");

async function createScheduleException() {
	const exception = await ScheduleException.create({
		date: '2027-01-02',
		isDayOff: true,
		startAt: '00:00:00',
		endAt: '23:59:59',
	})
}
module.exports = { createScheduleException }
