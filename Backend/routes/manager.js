const express = require('express');
const auth = require("../middleware/authenticated");
const router = express.Router({mergeParams: true});

const {getAppointments} = require("../controllers/appointments");
const mapCars = require("../helpers/mapCars");

// router.use((req, res, next) => {
// 	console.log('-----8------', req.method, req.url);
//
// })

router.get('/client_appointments', auth, async (req, res) => {
	try {
		const appData = await getAppointments()
		res.send({error: null, appointmentData: appData})
	} catch (e) {
		console.log(e);
		res.status(e.status).json({error: e.message});
	}
})

module.exports = router;
