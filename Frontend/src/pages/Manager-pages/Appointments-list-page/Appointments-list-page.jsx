/* eslint-disable react-refresh/only-export-components */
import { AppointmentsList } from './components';

import styled from 'styled-components';

const AppointmentsListPageContainer = ({ className }) => {
	return (
		<div className={className}>
			<h1>Актуальный список записей</h1>
			<AppointmentsList />
		</div>
	);
};

export const AppointmentsListPage = styled(AppointmentsListPageContainer)``;
