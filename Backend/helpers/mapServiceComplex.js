module.exports = (complexArr) => complexArr.map((complexData) =>({
	name: complexData.name,
	price: complexData.price,
	duration: complexData.duration,
	serviceList: complexData.serviceList.map(service => ({
		id: service._id,
		name: service.name,
		duration: service.duration,
		price: service.price
	})),
	category: complexData.category,
	id: complexData._id
}))



