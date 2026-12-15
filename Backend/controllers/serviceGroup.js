const ServiceGroupModel = require('../models/ServiceGroupModel')

async function createServiceGroup(workData) {
	return await ServiceGroupModel.create({...workData})
}

async function getServiceGroup() {
	return await ServiceGroupModel.find();
}

async function updateServiceGroup( filterData, dataUpdate) {
	return await ServiceGroupModel.findOneAndReplace(filterData, {...dataUpdate},{returnDocument: 'after'})
}

async function deleteServiceGroup(filterData) {
	await ServiceGroupModel.findOneAndDelete(filterData)
}

module.exports = {
	createServiceGroup,
	getServiceGroup,
	updateServiceGroup,
	deleteServiceGroup,
}
