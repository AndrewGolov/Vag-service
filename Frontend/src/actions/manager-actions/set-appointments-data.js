import { MANAGER_ACTIONS_TYPE } from './manager-action-type';

export const setAppointmentsData = (appData) => ({
	type: MANAGER_ACTIONS_TYPE.SET_APPOINTMENTS_DATA,
	payload: appData,
});
