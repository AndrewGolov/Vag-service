import { ROLE } from '../constants';
import { ACTION_TYPE, MANAGER_ACTIONS_TYPE } from '../actions';

const initialUserState = {
	id: null,
	login: null,
	roleId: ROLE.GUEST,
	appointments: [],
	cars: [],
};

export const userReducer = (state = initialUserState, { type, payload }) => {
	switch (type) {
		case ACTION_TYPE.SET_USER: {
			return {
				...state,
				...payload,
			};
		}

		case ACTION_TYPE.LOG_OUT: {
			return {
				...state,
				...initialUserState,
			};
		}

		case ACTION_TYPE.SET_USER_ROLE: {
			return { ...state };
		}

		case MANAGER_ACTIONS_TYPE.CHANGE_APPOINTMENT_STATUS: {
			return {
				...state,
				appointments: state.appointments.map((app) =>
					app._id === payload._id ? { ...app, status: payload.status } : app,
				),
			};
		}
		default:
			return state;
	}
};
