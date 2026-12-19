import { ACTION_TYPE } from '../action-type';

export const addService = (serviceId) => ({
	type: ACTION_TYPE.ADD_SERVICE_TO_BASKET,
	payload: serviceId,
});
