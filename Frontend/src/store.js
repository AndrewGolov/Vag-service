import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { userReducer, accReducer, scheduleReducer, basketServicesReducer, managerDataReducer } from './reducer';

const reducer = combineReducers({
	user: userReducer,
	acc: accReducer,
	schedule: scheduleReducer,
	basket: basketServicesReducer,
	managerData: managerDataReducer,
});

export const store = createStore(reducer, applyMiddleware(thunk));
