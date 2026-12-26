import { LimitedAccess, WheelLoader } from '../../components';
import { ROLE } from '../../constants';
import { Outlet } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';
import { selectIsLoading } from '../../selector';
import { useCallback } from 'react';
import { useFetchData } from '../../hooks';
import { ERROR } from '../../constants';
import { setAppointmentsData } from '../../actions/manager-actions/set-appointments-data';

export const ManagerPage = ({ className }) => {
	const dispatch = useDispatch();
	const isLoading = useSelector(selectIsLoading);

	const onLoadAppointmentsData = useCallback(
		({ appointmentData }) => {
			dispatch(setAppointmentsData(appointmentData));
		},
		[dispatch],
	);

	useFetchData({
		url: '/api/account/manager/client_appointments',
		onSuccess: onLoadAppointmentsData,
		errorMessage: ERROR.ERROR_LOADING_APPOINTMENTS_DATA,
	});

	if (isLoading) return <WheelLoader />;

	return (
		<div className={className}>
			<LimitedAccess accessRoles={[ROLE.ADMIN, ROLE.MANAGER]} showError={true}>
				<Outlet />
			</LimitedAccess>
		</div>
	);
};
