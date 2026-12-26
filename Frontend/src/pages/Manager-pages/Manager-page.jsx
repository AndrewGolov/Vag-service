/* eslint-disable react-refresh/only-export-components */
import { LimitedAccess, WheelLoader } from '../../components';
import { ROLE, ERROR } from '../../constants';
import { Outlet } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';
import { selectIsLoading } from '../../selector';
import { useCallback } from 'react';
import { useFetchData } from '../../hooks';
import { setAppointmentsData } from '../../actions/manager-actions/set-appointments-data';
import styled from 'styled-components';

const ManagerPageContainer = ({ className }) => {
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

	return (
		<div className={className}>
			<LimitedAccess accessRoles={[ROLE.ADMIN, ROLE.MANAGER]} showError={true}>
				<Outlet />
			</LimitedAccess>

			{isLoading && (
				<div className="loader-overlay">
					<WheelLoader />
				</div>
			)}
		</div>
	);
};

export const ManagerPage = styled(ManagerPageContainer)`
	position: relative;
	min-height: 100vh;

	.loader-overlay {
		position: fixed;
		inset: 0;
		z-index: 9999;

		display: flex;
		align-items: center;
		justify-content: center;

		background: rgba(25, 26, 32, 0.48);

		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);

		animation: overlay-appear 0.25s ease forwards;
	}

	@keyframes overlay-appear {
		from {
			opacity: 0;
		}

		to {
			opacity: 1;
		}
	}
`;
