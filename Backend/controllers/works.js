const WorksModel = require('../models/WorksModel')
const ServiceComplexModel = require('../models/ServiceComplexModel')

async function createWork(workData) {
	return await WorksModel.create({...workData})
}

async function getWork(reqWork) {
	const getData = await WorksModel.find()
	if (!reqWork) {
		return getData;
	}
	return await WorksModel.find({
		name: {$regex: reqWork, $options: 'i'}
	});
}

async function updateWork(filterData, dataUpdate) {
	return await WorksModel.findOneAndReplace(filterData, {...dataUpdate}, {returnDocument: 'after'})
}

async function deleteWork(id) {
	await WorksModel.findOneAndDelete({_id:id})
}



module.exports = {
	createWork,
	getWork,

}
