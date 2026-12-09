const {getSchedule} = require("../controllers/schedule");
const {getScheduleException} = require("../controllers/scheduleException");
const {getAppointments} = require("../controllers/appointments");

function minutesToTime(minutes) {
	const hours = Math.floor(minutes / 60);
	const mins = minutes % 60;
	return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

function generateSlots(oneDayData, slotDuration = 30) {
	let slots = []
	const startTimeHourMinute = oneDayData.startTime.split(':');
	const endTimeHourMinute = oneDayData.endTime.split(':');
	const startTimeInMinute = Number(startTimeHourMinute[0] * 60) + Number(startTimeHourMinute[1]);
	const endTimeInMinute = Number(endTimeHourMinute[0] * 60) + Number(endTimeHourMinute[1]);
	for (let i = startTimeInMinute; i < endTimeInMinute; i += slotDuration) {
		slots.push({
			startTime: minutesToTime(i),
			endTime: minutesToTime(i + slotDuration),
		});
	}
	return slots
}

async function getAvailableSlots(date) {
	const appointments = await getAppointments(date)
	console.log('-----CREATER_19___appointments----', appointments)

	const searchingDay = new Date(date).getDay();
	const {workTime, slotDuration} = await getSchedule()
	const scheduleExceptions = await getScheduleException()
	const foundedDay = workTime.find((item) => item.day === searchingDay);
	const hasException = scheduleExceptions.find((ex) => ex.date === date);
	const targetData = hasException && !hasException?.isDayOff ? hasException : foundedDay;

	if (!targetData) return []
	if (targetData?.isDayOff) return []
	if (!targetData?.isDayOff) return generateSlots(targetData, slotDuration)
	return generateSlots(targetData, slotDuration)
}

module.exports = {
	getAvailableSlots,
}

