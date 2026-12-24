const {Schema, model} = require('mongoose')

const ServiceComplexModelSchema = new Schema({
	name: {
		type: String,
		required: true,
		unique: true
	},
	price:{type:Number, required:true},
	duration:{type:Number, required:true},
	serviceList: [{type: Schema.Types.ObjectId, ref: 'work'}],
	category:{type: String, enum: ['ТО', 'Двигатель', 'Тормозная система', 'Система охлаждения','Ходовая','Трансмиссия','Система отработанных газов','Автоэлектрика','Другие'], default: 'Другие'},
})

const ServiceComplexModel = model('service_complex', ServiceComplexModelSchema)
module.exports = ServiceComplexModel
