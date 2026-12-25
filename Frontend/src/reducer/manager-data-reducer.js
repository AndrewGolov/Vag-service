import { MANAGER_ACTIONS_TYPE } from '../actions';

const initialManagerDataState = {
	appointmentsData: [],
	clientsData: [],
};

export const managerDataReducer = (state = initialManagerDataState, { type, payload }) => {
	switch (type) {
		case MANAGER_ACTIONS_TYPE.SET_APPOINTMENTS_DATA: {
			return {
				...state,
				appointmentsData: payload,
			};
		}

		default:
			return state;
	}
};
