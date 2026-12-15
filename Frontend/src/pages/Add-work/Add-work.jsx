/* eslint-disable react-refresh/only-export-components */
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { request } from '../../utils';
import { selectIsLoading } from '../../selector';

import styled from 'styled-components';

const AddWorkContainer = ({ className }) => {
	const isLoading = useSelector(selectIsLoading);

	const {
		handleSubmit,
		register,
		reset,
		formState: { errors },
	} = useForm({
		defaultValues: {
			name: '',
			duration: '',
			price: '',
		},
		mode: 'onChange',
	});

	const onSubmitForm = ({ name, price, duration }) => {
		const workData = { name, price: Number(price), duration: Number(duration)};
		console.log('workData___', workData);
		request('/api/services/add', 'POST', workData).then((data) => console.log('data___', data));
	};

	return (
		<form className={className} onSubmit={handleSubmit(onSubmitForm)}>
			<div>
				<label htmlFor="name">
					Название работы
					<input
						type="text"
						id="name"
						placeholder="Введите название работы"
						aria-invalid={!!errors.name}
						{...register('name')}
					/>
					<p className="field-error">{errors.name?.message || ' '}</p>
				</label>

				<label htmlFor="duration">
					Длительность работы
					<input
						type="text"
						id="duration"
						placeholder="Введите длительность работы"
						aria-invalid={!!errors.duration}
						{...register('duration')}
					/>
					<p className="field-error">{errors.duration?.message || ' '}</p>
				</label>

				<label htmlFor="price">
					Цена
					<input
						type="text"
						id="price"
						placeholder="Введите цену"
						aria-invalid={!!errors.price}
						{...register('price')}
					/>
					<p className="field-error">{errors.price?.message || ' '}</p>
				</label>
			</div>

			<button type="submit">Добавить работу</button>
		</form>
	);
};

export const AddWork = styled(AddWorkContainer)``;
