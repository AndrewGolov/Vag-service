import { ACTION_TYPE } from '../actions';

const initialBasketState = {
	selectedWorksId: [],
	totalCost: 0,
	totalDuration: '',
};

export const basketServicesReducer = (state = initialBasketState, { type, payload }) => {
	switch (type) {
		case ACTION_TYPE.ADD_SERVICE_TO_BASKET: {
			return {
				...state,
				selectedWorksId: [...state.selectedWorksId, payload],
			};
		}
		case ACTION_TYPE.LOAD_USER_BASKET: {
			return {
				...state,
				selectedWorksId: payload,
			};
		}
		case ACTION_TYPE.CLEAR_BASKET: {
			return initialBasketState;
		}
		case ACTION_TYPE.DELETE_SERVICE_FROM_BASKET: {
			return {
				...state,
				selectedWorksId: state.selectedWorksId.filter((id) => id !== payload),
			};
		}
		case ACTION_TYPE.ADD_TOTAL_COST_TO_BASKET: {
			return {
				...state,
				totalCost: payload,
			};
		}
		case ACTION_TYPE.ADD_TOTAL_DURATION_TO_BASKET: {
			return {
				...state,
				totalDuration: payload,
			};
		}
		case ACTION_TYPE.CLEAR_TOTAL_COST_DURATION: {
			return {
				...state,
				totalCost: 0,
				totalDuration: 0,
			};
		}

		default:
			return state;
	}
};
