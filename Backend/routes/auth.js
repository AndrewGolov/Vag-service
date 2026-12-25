const express = require("express");
const router = express.Router({mergeParams: true});

const mapUser = require('../helpers/mapUser.js');

const {register, login} = require('../controllers/user.js')

router.post("/register", async (req, res) => {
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
router.post("/login", async (req, res) => {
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
router.post("/logout", async (req, res) => {
	res.cookie('vag_token', '', {httpOnly: true}).send({error: null})
})

module.exports = router;
