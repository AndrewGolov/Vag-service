const { Schema, model } = require('mongoose');
const ROLES = require('../constants/ROLES.js');
const UserSchema = new Schema(
	{
		login: {
			type: String,
			required: true,
			unique: true,
		},
		password: {
			type: String,
			required: true,
		},
		role: {
			type: Number,
			required: true,
			default: ROLES.CLIENT,
		},

		cars: [{ type: Schema.Types.ObjectId, ref: 'Car' }],
		appointments: [{ type: Schema.Types.ObjectId, ref: 'Appointment' }],
	},
	{ timestamps: true },
);

const User = model('User', UserSchema);
module.exports = User;
