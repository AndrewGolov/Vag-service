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
		case MANAGER_ACTIONS_TYPE.CHANGE_APPOINTMENT_STATUS: {
			return {
				...state,
				appointmentsData: state.appointmentsData.map((app) =>
					app._id === payload._id ? { ...app, status: payload.status } : app,
				),
			};
		}

		default:
			return state;
	}
};
