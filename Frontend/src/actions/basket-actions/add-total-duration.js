import { ACTION_TYPE } from '../action-type';

export const addTotalDuration = (totalDurationFromServer) => ({
	type: ACTION_TYPE.ADD_TOTAL_DURATION_TO_BASKET,
	payload: totalDurationFromServer,
});
