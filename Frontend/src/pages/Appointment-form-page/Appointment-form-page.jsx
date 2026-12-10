/* eslint-disable react-refresh/only-export-components */
import { Link, useNavigate, useSearchParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { LogoLink } from '../../components';
import { selectIsLoading, selectUser } from '../../selector';

import styled from 'styled-components';

const AppointmentFormPageContainer = ({ className }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const user = useSelector(selectUser);
	const isLoading = useSelector(selectIsLoading)
	
	const [searchParams] = useSearchParams();
	const startTime = searchParams.get('startTime');
	const endTime = searchParams.get('endTime');
	console.log('startTime:', startTime);

	return (
		<div className={className}>	
			<div className="form-header">
				<LogoLink url="/account" />
				<h4>{user?.login}</h4>
				// Автомобиль на запись, если один в гараже то автоматически подставлять его, если несколько то
				выпадающий список с выбором автомобиля // Дата и время записи на сервис расчет времени // Перечень услуг
			</div>
			<button type="submit">Записаться</button>
			<Link to="/account/entry">Назад</Link>
		</div>
	);
};

export const AppointmentFormPage = styled(AppointmentFormPageContainer)``;
