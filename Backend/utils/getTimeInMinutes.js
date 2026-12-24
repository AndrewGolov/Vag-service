const getTimeInMinutes = (startTimeInString, endTimeInString) => {
	const startTimeHourMinute = startTimeInString.split(':');
	const endTimeHourMinute = endTimeInString.split(':');
	const startTimeInMinute = Number(startTimeHourMinute[0] * 60) + Number(startTimeHourMinute[1]);
	const endTimeInMinute = Number(endTimeHourMinute[0] * 60) + Number(endTimeHourMinute[1]);
	return {startTimeInMinute, endTimeInMinute}
}
module.exports = getTimeInMinutes;
