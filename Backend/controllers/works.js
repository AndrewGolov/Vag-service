const WorksModel = require('../models/WorksModel')
const ServiceGroupModel = require('../models/ServiceGroupModel')

async function createWork(workData) {
	console.log('CREATE_WORK__workData', workData)
	const targetGroup = await ServiceGroupModel.findOne({name: workData?.workGroup ? workData.workGroup : 'Общее'})
	const newWork = await WorksModel.create({...workData, worksGroup: targetGroup._id})
	await ServiceGroupModel.findByIdAndUpdate(targetGroup._id, {$push: {serviceList: newWork._id}})
	await newWork.populate('worksGroup')
	return newWork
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

async function deleteWork(filterData) {
	await WorksModel.findOneAndDelete(filterData)
}

async function getTotalPriceDurationWorks(worksId) {
	const getData = await WorksModel.find({_id: {$in: worksId}})
	return getData.reduce(
		(acc, work) => ({
			totalCost: acc.totalCost + work.price,
			totalDuration: acc.totalDuration + work.duration,
		}),
		{totalCost: 0, totalDuration: 0}
	);
}

module.exports = {
	createWork,
	getWork,
	updateWork,
	deleteWork,
	getTotalPriceDurationWorks
}
