const getTimeFromMinutes = require('./getTimeFromMinutes')

module.exports = (oneDayData, slotDuration = 30, totalDuration = 60) => {
	const slots = [];

	const startTimeHourMinute = oneDayData.startTime.split(':');
	const endTimeHourMinute = oneDayData.endTime.split(':');

	const startTimeInMinute = Number(startTimeHourMinute[0] * 60) + Number(startTimeHourMinute[1]);
	const endTimeInMinute = Number(endTimeHourMinute[0] * 60) + Number(endTimeHourMinute[1]);

	const reservedDuration = Math.ceil(totalDuration / slotDuration) * slotDuration;

	for (let i = startTimeInMinute; i < endTimeInMinute; i += slotDuration) {
		if (i + reservedDuration > endTimeInMinute) break;

		slots.push({
			startTime: getTimeFromMinutes(i),
			endTime: getTimeFromMinutes(i + reservedDuration),
		});
	}

	return slots;
}

