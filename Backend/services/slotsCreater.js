const {getSchedule} = require("../controllers/schedule");
const {getScheduleException} = require("../controllers/scheduleException");
const {getAppointments} = require("../controllers/appointments");

function minutesToTime(minutes) {
	const hours = Math.floor(minutes / 60);
	const mins = minutes % 60;
	return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

function getMinTimeSlot() {
	const minDate = new Date();
	minDate.setMinutes(minDate.getMinutes() + 120);

	return minDate;
}

function filterAvailableSlots(slots, date) {
	const minSlotTime = getMinTimeSlot();

	return slots.filter(({ startTime }) => {
		const [hours, minutes] = startTime.split(':').map(Number);
		const [year, month, day] = date.split('-').map(Number);

		const slotDate = new Date(year, month - 1, day, hours, minutes);

		return slotDate >= minSlotTime;
	});
}

function generateSlots(oneDayData, slotDuration = 30, window = 60) {
	let slots = []
	const startTimeHourMinute = oneDayData.startTime.split(':');
	const endTimeHourMinute = oneDayData.endTime.split(':');
	const startTimeInMinute = Number(startTimeHourMinute[0] * 60) + Number(startTimeHourMinute[1]);
	const endTimeInMinute = Number(endTimeHourMinute[0] * 60) + Number(endTimeHourMinute[1]);
	for (let i = startTimeInMinute; i < endTimeInMinute; i += slotDuration) {
		const slotObj = {
			startTime: minutesToTime(i),
			endTime: minutesToTime(i + window),
		}

		if (i + window > endTimeInMinute) break
		slots.push(slotObj);
	}
	return slots
}

async function getAvailableSlots(date) {
	const appointments = await getAppointments(date)
	console.log('-----CREATER_28___appointments----', appointments)

	const searchingDay = new Date(date).getDay();
	const {workTime, slotDuration, window} = await getSchedule()
	const scheduleExceptions = await getScheduleException()
	const foundedDay = workTime.find((item) => item.day === searchingDay);
	const hasException = scheduleExceptions.find((ex) => ex.date === date);
	if (hasException?.isDayOff) return []

	const targetData = hasException || foundedDay;

	if (!targetData) return []
	return filterAvailableSlots(
		generateSlots(targetData, slotDuration,window),
		date
	);
}

module.exports = {
	getAvailableSlots,
}

