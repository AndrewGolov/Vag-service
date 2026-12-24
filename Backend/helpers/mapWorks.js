module.exports = (worksArr) => worksArr.map((workData) =>({
	id: workData._id,
	name: workData.name,
	duration: workData.duration,
	price: workData.price,
}))



