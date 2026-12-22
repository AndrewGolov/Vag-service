import { ACTION_TYPE } from '../action-type';

export const loadUserBasket = (serviceIdData) => ({
	type: ACTION_TYPE.LOAD_USER_BASKET,
	payload: serviceIdData,
});
