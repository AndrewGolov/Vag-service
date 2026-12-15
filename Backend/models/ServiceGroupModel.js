const {Schema, model} = require('mongoose')

const ServiceGroupModelSchema = new Schema({
	name: {
		type: String,
		required: true,
		unique: true
	},
	serviceList: [{type: Schema.Types.ObjectId, ref: 'work',}]
})

const ServiceGroupModel = model('service_group', ServiceGroupModelSchema)
module.exports = ServiceGroupModel
