const getTimeFromMinutes = require('./getTimeFromMinutes')
const getTimeInMinutes = require('./getTimeInMinutes')

module.exports = (oneDayData, slotDuration = 30, totalDuration = 60, appointmentsDuration) => {
	const slots = [];
	const oneDayDataInMinutes = getTimeInMinutes(oneDayData.startTime, oneDayData.endTime)
	const appointmentInMinutes = appointmentsDuration.map((appData) => getTimeInMinutes(appData.startTime, appData.endTime))
	const reservedDuration = Math.ceil(totalDuration / slotDuration) * slotDuration;

	for (let i = oneDayDataInMinutes.startTimeInMinute; i < oneDayDataInMinutes.endTimeInMinute; i += slotDuration) {
		const slotEndTime = i + reservedDuration;
		if (slotEndTime > oneDayDataInMinutes.endTimeInMinute) break;
		const hasConflict = appointmentInMinutes.some(
			({ startTimeInMinute, endTimeInMinute }) =>
				i < endTimeInMinute && slotEndTime > startTimeInMinute,
		);

		if (hasConflict) continue;

		slots.push({
			startTime: getTimeFromMinutes(i),
			endTime: getTimeFromMinutes(i + reservedDuration),
		});
	}
	return slots;
}

