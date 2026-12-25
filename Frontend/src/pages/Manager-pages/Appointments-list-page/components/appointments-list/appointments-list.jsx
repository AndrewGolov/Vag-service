/* eslint-disable react-refresh/only-export-components */
import styled from 'styled-components';

const AppointmentsListContainer = ({ className, listData = [] }) => {
	return (
		<ul className={className}>
			{listData.length === 0 ? (
				<li>Список записей пуст</li>
			) : (
				listData.map(({ id, name, duration, cost, startTime, endTime, status }) => (
					<li key={id}>
						<span>{name}</span>
						<span>{duration}</span>
						<span>{cost}</span>
						<span>{startTime}</span>
						<span>{endTime}</span>
						<span>{status}</span>
					</li>
				))
			)}
		</ul>
	);
};

export const AppointmentsList = styled(AppointmentsListContainer)``;
