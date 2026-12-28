const express = require('express');
const auth = require('../middleware/authenticated');
const mapUser = require('../helpers/mapUser');
const { getCars } = require('../controllers/car');
const mapCars = require('../helpers/mapCars');
const router = express.Router({ mergeParams: true });

const mapSchedule = require('../helpers/mapSchedule.js');

const { getSchedule } = require('../controllers/schedule');
const { getScheduleException } = require('../controllers/scheduleException');
const { getAvailableSlots } = require('../services/slotsCreater');
const getTotalPriceDuration = require('../services/getTotalPriceDuration');
const { createAppointments } = require('../controllers/appointments');

const { createCar, editCar, deleteCar } = require('../controllers/car');

router.post('/schedule/slots', auth, async (req, res) => {
	try {
		const { totalCost, totalDuration } = await getTotalPriceDuration(req.body.services);
		const slots = await getAvailableSlots(req.query.date, totalDuration);
		res.status(200).json({
			error: null,
			slotsData: slots,
			cost: totalCost,
			duration: totalDuration,
		});
	} catch (e) {
		console.log(e.message, e.code);
		res.status(500).json({ error: 'Ошибка сервера' });
	}
});

router.post('/appointment_form/create_appointment', auth, async (req, res) => {
	try {
		const createdAppointmentData = await createAppointments(req.user.id, {
			car: req.body.car,
			...req.body.date,
			services: req.body.services,
		});
		res.status(200).json({
			error: null,
			res: createdAppointmentData,
		});
	} catch (e) {
		console.log(e.message, e.code);
		res.status(500).json({ error: 'Ошибка сервера' });
	}
});

router.post('/my-garage/add', auth, async (req, res) => {
	try {
		const newCar = await createCar(req.user.id, req.body);
		res.send({ error: null, carData: newCar });
	} catch (e) {
		console.log(e.message, e.code);
		res.status(500).json({ error: 'Не удалось добавить автомобиль в гараже' });
	}
});

router.get('/', auth, async (req, res) => {
	console.log('REQUEST_USER:', req.user);
	try {
		const user = await req.user.populate({
			path: 'appointments',
			populate: [{ path: 'car' }, { path: 'services' }, { path: 'user' }],
		});
		const respData = { ...mapUser(user), cars: mapCars(user.cars), services: user };

		res.send({ error: null, user: respData });
	} catch (e) {
		console.log(e);
		res.status(400).json({ error: e.message });
	}
});

router.get('/my-garage', auth, async (req, res) => {
	try {
		const carsDb = await getCars(req.user.id);
		res.send({ error: null, cars: mapCars(carsDb) });
	} catch (e) {
		console.log(e.message, e.code);
		res.status(500).json({ error: 'Ошибка сервера' });
	}
});

router.get('/schedule', auth, async (req, res) => {
	try {
		const scheduleData = await getSchedule();
		const scheduleExceptions = await getScheduleException();
		res.send({
			error: null,
			scheduleData: { schedule: mapSchedule(scheduleData), exceptions: scheduleExceptions },
		});
	} catch (e) {
		console.log(e.message, e.code);
		if (e.code === 11000) {
			return res.status(409).json({
				error: 'Коррекция графика на этот день уже существует',
			});
		}
		res.status(500).json({ error: 'Ошибка сервера' });
	}
});

router.patch('/my-garage/:id', auth, async (req, res) => {
	try {
		const updatedCar = await editCar(req.user.id, req.params.id, req.body);
		res.send({ error: null, carData: updatedCar });
	} catch (e) {
		console.log(e.message, e.code);
		res.status(500).json({ error: 'Не удалось сохранить новые данные' });
	}
});

router.delete('/my-garage/:id', auth, async (req, res) => {
	try {
		await deleteCar(req.params.id, req.user.id);
		console.log(`Автомобиль с ID ${req.params.id} удален из БД`);
		res.send({ error: null });
	} catch (e) {
		console.log(e.message, e.code);
		res.status(500).json({ error: 'Не удалось удалить автомобиль' });
	}
});

module.exports = router;
