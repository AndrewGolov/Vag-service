const {getSchedule} = require("../controllers/schedule");
const {getScheduleException} = require("../controllers/scheduleException");
const {getAppointments} = require("../controllers/appointments");
const slotsGenerator = require("../utils/slotsGenerator");

function getMinTimeSlot() {
	const minDate = new Date();
	minDate.setMinutes(minDate.getMinutes() + 120);
	return minDate;
}

function filterAvailableSlots(slots, date) {
	const minSlotTime = getMinTimeSlot();
	return slots.filter(({startTime}) => {
		const [hours, minutes] = startTime.split(':').map(Number);
		const [year, month, day] = date.split('-').map(Number);
		const slotDate = new Date(year, month - 1, day, hours, minutes);
		return slotDate >= minSlotTime;
	});
}

async function getAvailableSlots(date, totalDuration) {
	const appointments = await getAppointments(date) || []
	const appointmentsDuration = appointments.map((appointment) => ({startTime: appointment.startTime, endTime: appointment.endTime}));
	const searchingDay = new Date(date).getDay();
	const {workTime, slotDuration} = await getSchedule()
	const scheduleExceptions = await getScheduleException()
	const foundedDay = workTime.find((item) => item.day === searchingDay);
	const hasException = scheduleExceptions.find((ex) => ex.date === date);
	if (hasException?.isDayOff) return []

	const targetData = hasException || foundedDay;

	if (!targetData) return []
	return filterAvailableSlots(
		slotsGenerator(targetData, slotDuration, totalDuration,appointmentsDuration),
		date
	);
}

module.exports = {
	getAvailableSlots,
}

