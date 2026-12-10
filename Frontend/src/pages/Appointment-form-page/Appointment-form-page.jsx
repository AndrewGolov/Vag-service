/* eslint-disable react-refresh/only-export-components */
import { Link, useNavigate, useSearchParams } from 'react-router';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { request } from '../../utils';

import styled from 'styled-components';
import { LogoLink } from '../../components';

const AppointmentFormPageContainer = ({ className }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	const startTime = searchParams.get('startTime');
	const endTime = searchParams.get('endTime');
	console.log('startTime:', startTime);
	
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		defaultValues: {
			login: '',
			car: {
				brand: '',
				model: '',
				year: '',
				vin: '',
				regNum: '',
				bodyColor: '',
			},
		},
		resolver: yupResolver(),
		mode: 'onChange',
	});

	const onSubmitForm = ({ login, car }) => {
		if (!login) return;

		request('', 'POST', car)
			.then((resp) => {
				if (resp.error) {
					console.error(resp.error);
					return;
				}
				console.log(resp);
				navigate('/account');
				reset();
			})
			.catch((error) => {
				console.error(error.message);
			});
	};

	return (
		<form className={className} onSubmit={handleSubmit(onSubmitForm)}>
			<div className="form-header">
				<LogoLink url="/account" />
				// Список данных о пользователе Логин или ФИО + номер телефона для связи
				// Автомобиль на запись, если один в гараже то автоматически подставлять его, если несколько то выпадающий список с выбором автомобиля
				// Дата и время записи на сервис расчет времени 
				// Перечень услуг

			</div>
			<button type="submit">Записаться</button>
			<Link to="/account/entry">Назад</Link>
		</form>
	);
};

export const AppointmentFormPage = styled(AppointmentFormPageContainer)``;
