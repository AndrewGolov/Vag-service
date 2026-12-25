/* eslint-disable react-refresh/only-export-components */
import { AppointmentsList } from './components';
import { useAppointmentsData } from '../hooks';

import styled from 'styled-components';

const AppointmentsListPageContainer = ({ className }) => {
	const { appData } = useAppointmentsData();
	return (
		<div className={className}>
			<h1>Актуальный список записей</h1>
			<AppointmentsList listData={appData} />
		</div>
	);
};

export const AppointmentsListPage = styled(AppointmentsListPageContainer)``;
