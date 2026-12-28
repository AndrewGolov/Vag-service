import { MANAGER_ACTIONS_TYPE } from './manager-action-type';

export const changeAppointmentStatus = (id, newStatus) => ({
	type: MANAGER_ACTIONS_TYPE.CHANGE_APPOINTMENT_STATUS,
	payload: { _id: id, status: newStatus },
});
