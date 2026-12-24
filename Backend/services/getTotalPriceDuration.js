const WorksModel = require('../models/WorksModel')
const ServiceComplexModel = require('../models/ServiceComplexModel')

async function getTotalPriceDuration(servicesId) {
	const [worksData, complexData] = await Promise.all([WorksModel.find({_id: {$in: servicesId}}), ServiceComplexModel.find({_id: {$in: servicesId}})])
	const getData = worksData.concat(complexData)
	return getData.reduce(
		(acc, work) => ({
			totalCost: acc.totalCost + work.price,
			totalDuration: acc.totalDuration + work.duration,
		}),
		{totalCost: 0, totalDuration: 0}
	);
}

module.exports = getTotalPriceDuration
