require("dotenv").config();
const express = require('express')
const app = express();
const mongoose = require("mongoose");
const PORT = process.env.PORT || 3001;
const cookieParser = require("cookie-parser");

const auth = require('./middleware/authenticated')
const mapUser = require('./helpers/mapUser.js');
const mapCars = require('./helpers/mapCars.js');
const mapWorks = require('./helpers/mapWorks.js');
const mapServiceComplex = require('./helpers/mapServiceComplex.js');
const mapSchedule = require('./helpers/mapSchedule.js');
const {register, login} = require('./controllers/user.js')
const {createCar, getCars, editCar, deleteCar} = require("./controllers/car");
const {getSchedule} = require('./controllers/schedule');
const {createAppointments} = require('./controllers/appointments');
const {getScheduleException} = require('./controllers/scheduleException');
const {getAvailableSlots} = require('./services/slotsCreater')
const getTotalPriceDuration = require('./services/getTotalPriceDuration');
const {createWork, getWork} = require('./controllers/works');
const {
	createServiceComplex,
	getServiceComplex,
} = require('./controllers/serviceComplex');

app.use(express.json());
app.use(cookieParser())
/*
app.use((req, res, next) => {
	console.log('==========APP__24:req.method, req.body, req.params ===========', req.method, req.body, req.params);
	console.log('==========APP__25:req.url===========', req.url);
	next()
})

 */

app.post("/api/register", async (req, res) => {
	try {
		const {user, token} = await register(req.body.login, req.body.password);
		res
			.cookie('vag_token', token, {httpOnly: true})
			.send({error: null, user: mapUser(user)})
	} catch (e) {
		console.log(e.message, e.code)
		if (e.code === 11000) {
			return res.status(409).json({
				error: 'Пользователь с таким логином уже существует',
			})
		}
		res.status(500).json({error: 'Ошибка регистрации, попробуйте позже'});
	}
})
app.post("/api/login", async (req, res) => {
	try {
		const {user, token} = await login(req.body.login, req.body.password);
		res
			.cookie('vag_token', token, {httpOnly: true})
			.send({error: null, user: mapUser(user)})
	} catch (e) {
		console.log(e.message, e.code)
		res.status(500).json({error: e.message});
	}
})
app.post("/api/logout", async (req, res) => {
	res.cookie('vag_token', '', {httpOnly: true}).send({error: null})
})
app.get('/api/account', auth, async (req, res) => {
	res.send({error: null, user: mapUser(req.user)})
})
app.get('/api/account/my-garage', auth, async (req, res) => {
	try {
		const carsDb = await getCars(req.user.id);
		res.send({error: null, cars: mapCars(carsDb)})
	} catch (e) {
		console.log(e.message, e.code)
		res.status(500).json({error: 'Ошибка сервера'});
	}
})
app.post('/api/my-garage/add', auth, async (req, res) => {
	try {
		const newCar = await createCar(req.user.id, req.body)
		res.send({error: null, carData: newCar})
	} catch (e) {
		console.log(e.message, e.code)
		res.status(500).json({error: 'Не удалось добавить автомобиль в гараже'});
	}
})
app.patch('/api/my-garage/:id', auth, async (req, res) => {
	try {
		const updatedCar = await editCar(req.user.id, req.params.id, req.body)
		res.send({error: null, carData: updatedCar})

	} catch (e) {
		console.log(e.message, e.code)
		res.status(500).json({error: 'Не удалось сохранить новые данные'});
	}
})
app.delete('/api/my-garage/:id', auth, async (req, res) => {
	try {
		await deleteCar(req.params.id, req.user.id)
		console.log(`Автомобиль с ID ${req.params.id} удален из БД`)
		res.send({error: null})

	} catch (e) {
		console.log(e.message, e.code)
		res.status(500).json({error: 'Не удалось удалить автомобиль'});
	}
})
app.get('/api/account/schedule', auth, async (req, res) => {
	try {
		const scheduleData = await getSchedule();
		const scheduleExceptions = await getScheduleException()
		res.send({error: null, scheduleData: {schedule: mapSchedule(scheduleData), exceptions: scheduleExceptions}})
	} catch (e) {
		console.log(e.message, e.code)
		if (e.code === 11000) {
			return res.status(409).json({
				error: 'Коррекция графика на этот день уже существует',
			})
		}
		res.status(500).json({error: 'Ошибка сервера'});
	}
})
app.patch('/api/account/schedule/slots', auth, async (req, res) => {
	try {
		const {totalCost, totalDuration} = await getTotalPriceDuration(req.body.services)
		const slots = await getAvailableSlots(req.query.date, totalDuration)
		res.status(200).json({
			error: null,
			slotsData: slots,
			cost: totalCost,
			duration: totalDuration
		})
	} catch (e) {
		console.log(e.message, e.code)
		res.status(500).json({error: 'Ошибка сервера'});
	}
})
app.post('/api/account/appointment_form/create_appointment', auth, async (req, res) => {
	try {
		const createdAppointmentData = await createAppointments(req.user.id, {
			car: req.body.car, ...req.body.date,
			services: req.body.services
		})
		res.status(200).json({
			error: null,
			res: createdAppointmentData
		})
	} catch (e) {
		console.log(e.message, e.code)
		res.status(500).json({error: 'Ошибка сервера'});
	}
})
app.post('/api/services/add', auth, async (req, res) => {
	try {
		const newWork = await createWork(req.body)
		res.send({error: null, workData: newWork})
	} catch (e) {
		console.log(e.message, e.code)
		if (e.code === 11000) {
			return res.status(409).json({
				error: 'Такой вид работ уже существует',
			})
		}
		res.status(500).json({error: 'Не удалось сохранить, ошибка сервера'});
	}
})
app.post('/api/services/add_complex', auth, async (req, res) => {
	try {
		const newComplex = await createServiceComplex(req.body)
		res.send({error: null, complexData: newComplex})
	} catch (e) {
		console.log(e.message, e.code)
		if (e.code === 11000) {
			return res.status(409).json({
				error: 'Такой комплекс работ уже существует',
			})
		}
		res.status(500).json({error: 'Не удалось сохранить, ошибка сервера'});
	}
})
app.get('/api/services', auth, async (req, res) => {
	try {
		const searchValue = req.query.search?.trim()
		if (!searchValue) {
			const servicesData = await getServiceComplex()
			const worksData = await getWork()
			return res.status(200).json({
				error: null,
				work: mapWorks(worksData),
				complex: mapServiceComplex(servicesData)
			})
		}
		const [works, complexes] = await Promise.all([
			getWork(req.query.search),
			getServiceComplex(req.query.search)
		])
		return res.status(200).json({error: null, work: mapWorks(works), complex: mapServiceComplex(complexes)})
	} catch (e) {
		console.log(e.message, e.code)
		res.status(500).json({error: 'Ошибка сервера'});
	}
})

const startServer = async () => {
	await mongoose.connect(process.env.MONGO_DB_URL)
	app.listen(PORT, () => {
		console.log(`Server started on port ${PORT}`)
	})
}
startServer().catch((err) => {
	console.log(err)
})
