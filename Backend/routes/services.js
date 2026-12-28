const express = require('express');

const router = express.Router({ mergeParams: true });
const auth = require('../middleware/authenticated');
const hasRole = require('../middleware/hasRole');
const ROLES = require('../constants/ROLES');
const mapWorks = require('../helpers/mapWorks.js');
const mapServiceComplex = require('../helpers/mapServiceComplex.js');

const { createWork, getWork } = require('../controllers/works');
const { createServiceComplex, getServiceComplex } = require('../controllers/serviceComplex');

router.post('/add', auth, hasRole([ROLES.ADMIN, ROLES.MANAGER]), async (req, res) => {
	try {
		const newWork = await createWork(req.body);
		res.send({ error: null, workData: newWork });
	} catch (e) {
		console.log(e.message, e.code);
		if (e.code === 11000) {
			return res.status(409).json({
				error: 'Такой вид работ уже существует',
			});
		}
		res.status(500).json({ error: 'Не удалось сохранить, ошибка сервера' });
	}
});

router.post('/add_complex', auth, hasRole([ROLES.ADMIN, ROLES.MANAGER]), async (req, res) => {
	try {
		const newComplex = await createServiceComplex(req.body);
		res.send({ error: null, complexData: newComplex });
	} catch (e) {
		console.log(e.message, e.code);
		if (e.code === 11000) {
			return res.status(409).json({
				error: 'Такой комплекс работ уже существует',
			});
		}
		res.status(500).json({ error: 'Не удалось сохранить, ошибка сервера' });
	}
});

router.get('/', auth, async (req, res) => {
	try {
		const searchValue = req.query.search?.trim();
		if (!searchValue) {
			const servicesData = await getServiceComplex();
			const worksData = await getWork();
			return res.status(200).json({
				error: null,
				work: mapWorks(worksData),
				complex: mapServiceComplex(servicesData),
			});
		}
		const [works, complexes] = await Promise.all([getWork(req.query.search), getServiceComplex(req.query.search)]);
		return res.status(200).json({ error: null, work: mapWorks(works), complex: mapServiceComplex(complexes) });
	} catch (e) {
		console.log(e.message, e.code);
		res.status(500).json({ error: 'Ошибка сервера' });
	}
});

module.exports = router;
