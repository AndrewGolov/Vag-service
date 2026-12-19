export const calculationTotalPriceTime = ({ works, selectedWorksId }) => {
    const selectedWorksData = works.filter(({ _id }) =>
        selectedWorksId.includes(_id)
    );

    return selectedWorksData.reduce(
        (acc, work) => ({
            totalCost: acc.totalCost + work.price,
            totalDuration: acc.totalDuration + work.duration,
        }),
        { totalCost: 0, totalDuration: 0 }
    );
};