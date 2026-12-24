const {Schema, model} = require('mongoose')

const WorksModelSchema = new Schema({
	name: {type: String, required: true, unique: true},
	duration: {type: Number, required: true,},
	price: {type: Number, required: true, default: 0},
	serviceComplex: [{type: Schema.Types.ObjectId, ref: 'service_complex'}]
})

const WorksModel = model('work', WorksModelSchema)
module.exports = WorksModel
