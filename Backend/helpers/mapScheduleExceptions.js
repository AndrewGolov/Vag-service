module.exports = (exceptions) =>
	exceptions.map((ex) => ({date: ex.date,
		isDayOff: ex.isDayOff,
		startTime: ex.startTime,
		endTime: ex.endTime}))
