
/* eslint-disable react-refresh/only-export-components */

import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import {
	FiCreditCard,
	FiClock,
	FiCalendar,
	FiArrowLeft,
} from 'react-icons/fi';
import { WheelLoader } from '../../components';
import { AppointmentServicesList } from './components';
import {
	selectAccCars,
	selectIsLoading,
	selectTotalCost,
	selectTotalDuration,
	selectSelectedWorksId,
} from '../../selector';
import { setCars, setServerError, setLoaded, setLoading } from '../../actions';
import { mapSelectOptionsCar, selectStyles } from './utils';
import { request } from '../../utils';
import Select from 'react-select';
import styled from 'styled-components';

const AppointmentFormPageContainer = ({ className }) => {
	const [servicesData, setServicesData] = useState([]);
	const [selectedCar, setSelectedCar] = useState(null);
	const [searchParams] = useSearchParams();
	const dispatch = useDispatch();

	const cars = useSelector(selectAccCars);
	const isLoading = useSelector(selectIsLoading);
	const totalCost = useSelector(selectTotalCost);
	const totalDuration = useSelector(selectTotalDuration);
	const selectedServicesId = useSelector(selectSelectedWorksId);

	const optionsCars = mapSelectOptionsCar(cars);

	const appointmentTime = {
		date: searchParams.get('date'),
		startTime: searchParams.get('startTime'),
		endTime: searchParams.get('endTime'),
	};

	const hasAppointmentTime =
		appointmentTime.date &&
		appointmentTime.startTime &&
		appointmentTime.endTime;

	const selectedServicesData = servicesData.filter(({ _id }) =>
		selectedServicesId.includes(_id)
	);

	useEffect(() => {
		dispatch(setLoading());

		Promise.all([
			request('/api/account/my-garage'),
			request('/api/services/all_works'),
		])
			.then(([carsResponse, worksResponse]) => {
				if (carsResponse.error) {
					dispatch(setServerError(carsResponse.error));
					return;
				}

				if (worksResponse.error) {
					dispatch(setServerError(worksResponse.error));
					return;
				}

				setServicesData(worksResponse.works);
				dispatch(setCars(carsResponse.cars));
			})
			.catch((e) => {
				console.error(e);
				dispatch(setServerError(e));
			})
			.finally(() => dispatch(setLoaded()));
	}, [dispatch]);

	if (isLoading) return <WheelLoader />;

	return (
		<main className={className}>
			<div className="page-background" />

			<section className="form-wrapper">
				<div className="form-heading">
					<span className="eyebrow">VAG FAN SERVICE</span>
					<h1>Оформление записи</h1>
					<p>Заполните данные для записи на обслуживание автомобиля</p>
				</div>

				<div className="form-card">
					{/* Выбор автомобиля */}
					<div className="section-heading">
						<div>
							<h2>Автомобиль</h2>
							<p>Выберите автомобиль из вашего гаража</p>
						</div>
					</div>

					<div className="field">
						<label htmlFor="appointment-car">Ваш автомобиль</label>

						<Select
							inputId="appointment-car"
							options={optionsCars}
							value={selectedCar}
							onChange={setSelectedCar}
							placeholder="Выберите автомобиль"
							noOptionsMessage={() => 'В гараже пока нет автомобилей'}
							styles={selectStyles}
							isSearchable
						/>
					</div>

					<div className="section-divider" />

					{/* Выбранные работы */}
					<div className="section-heading">
						<div>
							<h2>Выбранные работы</h2>
							<p>Состав услуг для обслуживания автомобиля</p>
						</div>
					</div>

					<AppointmentServicesList servicesData={selectedServicesData} />

					{/* Информация о записи */}
					<div className="appointment-summary">
						<div className="summary-item">
							<div className="summary-icon">
								<FiCreditCard />
							</div>

							<div className="summary-content">
								<span className="summary-label">ОБЩАЯ СУММА</span>
								<strong className="summary-value">
									{totalCost.toLocaleString('ru-RU')} <small>₽</small>
								</strong>
							</div>
						</div>

						<div className="summary-item">
							<div className="summary-icon">
								<FiClock />
							</div>

							<div className="summary-content">
								<span className="summary-label">ДЛИТЕЛЬНОСТЬ</span>
								<strong className="summary-value">
									{totalDuration} <small>мин.</small>
								</strong>
							</div>
						</div>

						{hasAppointmentTime && (
							<>
								<div className="summary-item">
									<div className="summary-icon">
										<FiCalendar />
									</div>

									<div className="summary-content">
										<span className="summary-label">ДАТА ЗАПИСИ</span>
										<strong className="summary-value">
											{appointmentTime.date.split('-').reverse().join('.')}
										</strong>
									</div>
								</div>

								<div className="summary-item">
									<div className="summary-icon">
										<FiClock />
									</div>

									<div className="summary-content">
										<span className="summary-label">ВРЕМЯ ЗАПИСИ</span>
										<strong className="summary-value">
											{appointmentTime.startTime} – {appointmentTime.endTime}
										</strong>
									</div>
								</div>
							</>
						)}
					</div>

					{/* Навигация и оформление */}
					<div className="form-footer">
						<div className="back-links">
							<Link
								to="/account/appointment_form/choose_day"
								className="back-button"
							>
								<FiArrowLeft />
								К выбору даты
							</Link>

							<Link to="/account/services" className="back-button">
								<FiArrowLeft />
								Редактировать услуги
							</Link>
						</div>

						<button
							type="button"
							className="submit-button"
							disabled={!selectedCar}
							onClick={() => alert('Запись оформлена!')}
						>
							Разместить запись
							<span>→</span>
						</button>
					</div>
				</div>

				<p className="footer-note">
					VAG FAN SERVICE <span>•</span> Сервис и обслуживание автомобилей VAG
				</p>
			</section>
		</main>
	);
};

export const AppointmentFormPage = styled(AppointmentFormPageContainer)`
	position: relative;
	min-height: 100vh;
	padding: 24px 6%;

	background: #191a20;
	color: #f1f1f1;
	overflow: hidden;

	.page-background {
		position: fixed;
		inset: 0;
		pointer-events: none;

		background:
			radial-gradient(ellipse at 15% 15%, rgba(253, 184, 19, 0.07), transparent 38%),
			radial-gradient(ellipse at 85% 85%, rgba(237, 28, 36, 0.045), transparent 35%);
	}

	.form-wrapper {
		position: relative;
		z-index: 1;

		max-width: 780px;
		margin: 55px auto 30px;
	}

	.form-heading {
		margin-bottom: 28px;

		h1 {
			margin: 12px 0 8px;
			font-size: clamp(28px, 4vw, 38px);
			font-weight: 700;
			letter-spacing: -1px;
		}

		p {
			margin: 0;
			color: #92949e;
			font-size: 14px;
			line-height: 1.6;
		}
	}

	.eyebrow {
		color: #fdb813;
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 3px;
	}

	.form-card {
		padding: 30px;

		background: linear-gradient(
			145deg,
			rgba(255, 255, 255, 0.075),
			rgba(255, 255, 255, 0.025)
		);

		border: 1px solid rgba(255, 255, 255, 0.11);
		border-radius: 22px;

		box-shadow: 0 25px 70px rgba(0, 0, 0, 0.3);

		backdrop-filter: blur(20px);
		-webkit-backdrop-filter: blur(20px);
	}

	.section-heading {
		display: flex;
		align-items: center;
		gap: 15px;
		margin-bottom: 18px;

		h2 {
			margin: 0 0 5px;
			font-size: 17px;
			font-weight: 650;
		}

		p {
			margin: 0;
			color: #858791;
			font-size: 12px;
		}
	}

	.section-divider {
		height: 1px;
		margin: 26px 0;
		background: rgba(255, 255, 255, 0.08);
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 10px;

		label {
			color: #c5c6cc;
			font-size: 13px;
			font-weight: 600;
		}
	}

	/* Компактная сводка записи */
	.appointment-summary {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 9px;
		margin-top: 20px;
	}

	.summary-item {
		display: flex;
		align-items: center;
		gap: 11px;
		min-width: 0;
		padding: 12px 14px;

		background: linear-gradient(
			135deg,
			rgba(39, 41, 49, 0.8),
			rgba(29, 31, 38, 0.9)
		);

		border: 1px solid rgba(255, 255, 255, 0.07);
		border-radius: 12px;

		transition: border-color 0.2s ease;

		&:hover {
			border-color: rgba(253, 184, 19, 0.25);
		}
	}

	.summary-icon {
		display: grid;
		flex-shrink: 0;
		place-items: center;

		width: 34px;
		height: 34px;

		background: rgba(253, 184, 19, 0.09);
		border-radius: 9px;

		color: #fdb813;
		font-size: 17px;
	}

	.summary-content {
		display: flex;
		flex-direction: column;
		gap: 4px;
		min-width: 0;
	}

	.summary-label {
		color: #92949e;
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 0.8px;
	}

	.summary-value {
		color: #e8e9ed;
		font-size: 17px;
		font-weight: 700;
		line-height: 1.25;
		white-space: nowrap;

		small {
			margin-left: 2px;
			color: #a7a9b0;
			font-size: 11px;
			font-weight: 500;
		}
	}

	/* Навигация */
	.form-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		margin-top: 28px;
	}

	.back-links {
		display: flex;
		flex-wrap: wrap;
		gap: 9px;
	}

	.back-button {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		padding: 9px 12px;

		background: rgba(255, 255, 255, 0.035);
		border: 1px solid rgba(255, 255, 255, 0.09);
		border-radius: 9px;

		color: #a4a5ad;
		font-size: 11px;
		font-weight: 600;
		text-decoration: none;
		white-space: nowrap;

		transition:
			color 0.2s ease,
			background 0.2s ease,
			border-color 0.2s ease;

		svg {
			font-size: 13px;
		}

		&:hover {
			color: #fdb813;
			background: rgba(253, 184, 19, 0.07);
			border-color: rgba(253, 184, 19, 0.25);
		}

		&:focus-visible {
			outline: 2px solid #fdb813;
			outline-offset: 3px;
		}
	}

	.submit-button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 18px;

		min-height: 46px;
		padding: 0 20px;

		background: linear-gradient(135deg, #fdb813, #e99c00);
		border: none;
		border-radius: 11px;

		color: #191a20;
		font-size: 12px;
		font-weight: 800;

		cursor: pointer;
		box-shadow: 0 6px 22px rgba(253, 184, 19, 0.17);

		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease;

		&:hover:not(:disabled) {
			transform: translateY(-2px);
			box-shadow: 0 9px 28px rgba(253, 184, 19, 0.28);
		}

		&:active:not(:disabled) {
			transform: scale(0.98);
		}

		&:disabled {
			background: linear-gradient(135deg, #55565d, #414249);
			color: #92949e;
			cursor: not-allowed;
			box-shadow: none;
			opacity: 0.65;
		}

		span {
			font-size: 18px;
		}
	}

	.footer-note {
		margin-top: 24px;
		color: #656771;
		font-size: 10px;
		text-align: center;
		letter-spacing: 0.4px;

		span {
			padding: 0 5px;
			color: #fdb813;
		}
	}

	@media (max-width: 600px) {
		padding: 16px;

		.form-wrapper {
			margin-top: 35px;
		}

		.form-card {
			padding: 20px 16px;
			border-radius: 17px;
		}

		.appointment-summary {
			grid-template-columns: 1fr;
			gap: 8px;
		}

		.summary-item {
			padding: 11px 13px;
		}

		.form-footer {
			align-items: stretch;
			flex-direction: column-reverse;
		}

		.back-links {
			flex-direction: column;
		}

		.back-button {
			justify-content: center;
			padding: 10px;
		}

		.submit-button {
			width: 100%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		*,
		*::before,
		*::after {
			transition: none !important;
		}
	}
`;