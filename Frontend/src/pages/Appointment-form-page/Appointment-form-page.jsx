/* eslint-disable react-refresh/only-export-components */

import { useEffect, useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import { WheelLoader } from '../../components';
import { AppointmentServicesList, AppointmentInfo, SelectCarSection, FormFooter } from './components';

import { selectIsLoading, selectSelectedWorksId } from '../../selector';

import { setCars, setServerError, setLoaded, setLoading, clearBasket } from '../../actions';

import { request } from '../../utils';
import styled from 'styled-components';

const AppointmentFormPageContainer = ({ className }) => {
	const [servicesData, setServicesData] = useState([]);
	const [selectedCar, setSelectedCar] = useState(null);
	const [isLocalLoading, setIsLocalLoading] = useState(false);

	const [searchParams] = useSearchParams();
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const isLoading = useSelector(selectIsLoading);
	const selectedServicesId = useSelector(selectSelectedWorksId);

	const appointmentTime = {
		date: searchParams.get('date'),
		startTime: searchParams.get('startTime'),
		endTime: searchParams.get('endTime'),
	};

	const hasSelectedServices = selectedServicesId.length > 0;

	const hasSelectedAppointmentDate = Boolean(
		appointmentTime.date && appointmentTime.startTime && appointmentTime.endTime,
	);

	const hasSelectedCar = Boolean(selectedCar);

	const isAppointmentSelectedData = hasSelectedServices && hasSelectedCar && hasSelectedAppointmentDate;

	const selectedServicesData = servicesData.filter(({ _id }) => selectedServicesId.includes(_id));

	const onSubmitAppointment = () => {
		if (!isAppointmentSelectedData || isLocalLoading) return;
		setIsLocalLoading(true);

		const appointmentData = {
			date: appointmentTime,
			services: selectedServicesId,
			car: selectedCar.id,
		};
		request('/api/account/appointment_form/create_appointment', 'POST', appointmentData)
			.then(({ error, res }) => {
				if (error) {
					dispatch(setServerError(error));
					return;
				}
				dispatch(clearBasket());
				alert(`Запись создана ${res?.date} время c ${res?.startTime} до ${res?.endTime}`);
				navigate('/account');
			})
			.catch((e) => {
				console.error(e);
				dispatch(setServerError(e));
			})
			.finally(() => setIsLocalLoading(false));
	};

	useEffect(() => {
		dispatch(setLoading());

		Promise.all([request('/api/account/my-garage'), request('/api/services/all_works')])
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
					<SelectCarSection value={selectedCar} onChange={setSelectedCar} />

					<div className="section-divider" />

					{/* Выбранные работы */}
					<AppointmentServicesList servicesData={selectedServicesData} />

					{/* Информация о записи */}
					{isAppointmentSelectedData && (
						<div className="appointment-info-animation">
							<AppointmentInfo appointmentTime={appointmentTime} />
						</div>
					)}

					{/* Навигация и оформление */}
					{isAppointmentSelectedData && (
						<div className="form-footer-animation">
							<FormFooter onSubmitAppointment={onSubmitAppointment} isLocalLoading={isLocalLoading} />
						</div>
					)}

					{/* Выбор даты и времени */}
					{hasSelectedServices && !hasSelectedAppointmentDate && (
						<div className="form-footer-animation">
							<Link to="/account/appointment_form/choose_day" className="choose-date-link">
								<span>Выбрать дату и время</span>
								<span className="link-arrow">→</span>
							</Link>
						</div>
					)}
				</div>
				{isLocalLoading && (
				<div className="slots-loader-overlay">
					<WheelLoader text="Резервирование времени..." />
				</div>
			)}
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

		background: linear-gradient(145deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.025));
		border: 1px solid rgba(255, 255, 255, 0.11);
		border-radius: 22px;

		box-shadow: 0 25px 70px rgba(0, 0, 0, 0.3);

		backdrop-filter: blur(20px);
		-webkit-backdrop-filter: blur(20px);
	}

	.section-divider {
		height: 1px;
		margin: 26px 0;
		background: rgba(255, 255, 255, 0.08);
	}

	/* Ссылка на выбор даты */
	.choose-date-link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 15px;

		width: fit-content;
		min-width: 240px;
		margin-top: 24px;
		padding: 13px 18px;

		color: #fdb813;
		font-size: 13px;
		font-weight: 650;
		text-decoration: none;

		background: linear-gradient(135deg, rgba(253, 184, 19, 0.13), rgba(253, 184, 19, 0.045));

		border: 1px solid rgba(253, 184, 19, 0.3);
		border-radius: 11px;

		box-shadow: 0 5px 18px rgba(0, 0, 0, 0.12);

		transition:
			background 0.25s ease,
			border-color 0.25s ease,
			transform 0.25s ease,
			box-shadow 0.25s ease;

		&:hover {
			background: rgba(253, 184, 19, 0.18);
			border-color: rgba(253, 184, 19, 0.65);
			transform: translateY(-2px);
			box-shadow: 0 8px 22px rgba(253, 184, 19, 0.1);
		}

		&:active {
			transform: scale(0.98);
		}

		&:focus-visible {
			outline: 2px solid #fdb813;
			outline-offset: 4px;
		}

		.link-arrow {
			font-size: 19px;
			line-height: 1;
			transition: transform 0.25s ease;
		}

		&:hover .link-arrow {
			transform: translateX(4px);
		}
	}

	.appointment-info-animation,
	.form-footer-animation {
		animation: reveal-section 0.4s cubic-bezier(0.2, 0.7, 0.2, 1) both;
	}

	.form-footer-animation {
		animation-delay: 0.1s;
	}

	@keyframes reveal-section {
		from {
			opacity: 0;
			transform: translateY(12px);
		}

		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.slots-loader-overlay {
		position: absolute;
		inset: 0;
		z-index: 20;

		display: flex;
		align-items: center;
		justify-content: center;

		border-radius: inherit;

		background: rgba(25, 26, 32, 0.48);

		backdrop-filter: blur(7px);
		-webkit-backdrop-filter: blur(7px);

		animation: loader-appearance 0.2s ease-out;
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

		.choose-date-link {
			width: 100%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.appointment-info-animation,
		.form-footer-animation {
			animation: none;
		}

		.choose-date-link,
		.choose-date-link .link-arrow {
			transition: none;
		}
	}
`;
