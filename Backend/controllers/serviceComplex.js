const ServiceComplexModel = require('../models/ServiceComplexModel')
const WorksModel = require('../models/WorksModel')

async function createServiceComplex(workData) {
	const works = await WorksModel.find({
		_id: {$in: workData.serviceList},
	});

	if (works.length !== workData.serviceList.length) {
		throw new Error('Некоторые работы не найдены');
	}
	const {totalCost, totalDuration} = works.reduce(
		(acc, {price, duration}) => {
			acc.totalCost += price;
			acc.totalDuration += duration;
			return acc;
		},
		{
			totalCost: 0,
			totalDuration: 0,
		},
	);

	const newComplex = await ServiceComplexModel.create({...workData, price: totalCost, duration: totalDuration})
	await WorksModel.updateMany({_id: {$in: workData.serviceList}}, {$addToSet: {serviceComplex: newComplex._id}})
	await newComplex.populate('serviceList');
	return newComplex;
}
async function getServiceComplex(reqWork) {
	if (!reqWork) {
		return await ServiceComplexModel.find();
	}
	return await ServiceComplexModel.find({
		name: {$regex: reqWork, $options: 'i'}
	});
}


/*
async function updateServiceComplex(filterData, dataUpdate) {
	return await ServiceComplexModel.findOneAndReplace(filterData, {...dataUpdate}, {returnDocument: 'after'})
}

async function deleteServiceComplex(filterData) {
	await ServiceComplexModel.findOneAndDelete(filterData)
}
 */

module.exports = {
	createServiceComplex,
	getServiceComplex,
}
