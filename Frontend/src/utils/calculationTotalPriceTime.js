export const calculationTotalPriceTime = (selectedWorksData) =>
	selectedWorksData.reduce(
		(acc, work) => ({
			totalCost: acc.totalCost + work.price,
			totalDuration: acc.totalDuration + work.duration,
		}),
		{ totalCost: 0, totalDuration: 0 },
	);
