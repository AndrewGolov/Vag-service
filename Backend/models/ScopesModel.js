const {Schema, model} = require('mongoose')

const ScopesModelSchema = new Schema({
	name: {type: String, required: true, unique: true},
	duration: {type: Number, required: true,},
	price: {type: Number, required: true},
	worksList:[{type: Schema.Types.ObjectId, ref: 'Work'}],

})

const ScopesModel = model('scope', ScopesModelSchema)
module.exports = ScopesModel
