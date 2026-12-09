import { ACTION_TYPE } from '../actions';

const initialAccState = {
	workTime: [],
	slotDuration: 60,
	exceptionDays: [],
};

export const scheduleReducer = (state = initialAccState, { type, payload }) => {
	switch (type) {
		case ACTION_TYPE.SET_SCHEDULE: {
			return {
				...state,
				workTime: payload.schedule.workTime,
				slotDuration: payload.schedule.slotDuration,
				exceptionDays: payload.exceptions,
			};
		}

		default:
			return state;
	}
};
