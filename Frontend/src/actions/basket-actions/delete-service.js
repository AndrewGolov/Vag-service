import { ACTION_TYPE } from '../action-type';

export const deleteService = (serviceId) => ({
	type: ACTION_TYPE.DELETE_SERVICE_FROM_BASKET,
	payload: serviceId,
});
