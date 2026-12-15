const {Schema, model} = require('mongoose')

const WorksModelSchema = new Schema({
	name: {type: String, required: true, unique: true},
	duration: {type: Number, required: true,},
	price: {type: Number, required: true, default: 0},
	worksGroup: {type: Schema.Types.ObjectId, ref: 'service_group'}
})

const WorksModel = model('work', WorksModelSchema)
module.exports = WorksModel
