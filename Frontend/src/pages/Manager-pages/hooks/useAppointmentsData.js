import { useCallback } from 'react';
import { useFetchData } from '../../../../hooks';
import { ERROR } from '../../../constants';

export const useAppointmentsData = () => {
	const onLoadAppointmentsData = useCallback((data) => {
		console.log(data);
	}, []);

	useFetchData({
		url: 'account/manager/client_appointments',
		onSuccess: onLoadAppointmentsData,
		errorMessage: ERROR.ERROR_LOADING_APPOINTMENTS_DATA,
	});
};
