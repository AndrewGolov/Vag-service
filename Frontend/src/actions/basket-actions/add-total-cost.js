import { ACTION_TYPE } from '../action-type';

export const addTotalCost = (totalCostFromServer) => ({
	type: ACTION_TYPE.ADD_TOTAL_COST_TO_BASKET,
	payload: totalCostFromServer,
});
