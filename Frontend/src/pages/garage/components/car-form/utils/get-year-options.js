export const getYearOptions = () => {
	const lastYear = new Date().getFullYear();
	let yearsArr = [];
	for (let i = 1950; i <= lastYear; i++) {
		yearsArr.push({ value: String(i), label: String(i) });
	}
	return yearsArr.reverse();
};
