
/* eslint-disable react-refresh/only-export-components */
import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { WheelLoader } from '../../components';
import { selectAccCars, selectIsLoading, selectUser } from '../../selector';
import { useFetchData } from '../../hooks';
import { setCars } from '../../actions';
import { mapSelectOptionsCar,selectStyles } from './utils';
import Select from 'react-select';
import styled from 'styled-components';


const AppointmentFormPageContainer = ({ className }) => {
	const dispatch = useDispatch();
	const user = useSelector(selectUser);
	const cars = useSelector(selectAccCars);
	const isLoading = useSelector(selectIsLoading);
	
	const getCars = useCallback(
		({ cars }) => dispatch(setCars(cars)),
		[dispatch],
	);

	const optionsCars = mapSelectOptionsCar(cars);

	useFetchData({
		url: '/api/account/my-garage',
		onSuccess: getCars,
		errorMessage: 'Не удалось загрузить автомобили из гаража',
	});

	if (isLoading) return <WheelLoader />;

	return (
		<main className={className}>
			<div className="page-background" />

			<header className="top-bar">
				<div className="user-info">
					<span className="user-avatar">
						{user?.login?.charAt(0).toUpperCase()}
					</span>
					<span className="user-login">{user?.login}</span>
				</div>
			</header>

			<section className="form-wrapper">
				<div className="form-heading">
					<span className="eyebrow">VAG FAN SERVICE</span>
					<h1>Оформление записи</h1>
					<p>Заполните данные для записи на обслуживание автомобиля</p>
				</div>

				<div className="form-card">
					{/*	
					<div className="section-heading">
						<div>
							<h2>Детали записи</h2>
							<p>Выбранное время обслуживания</p>
						</div>
					</div>
					
					<div className="appointment-time">
						<div className="time-icon">◷</div>
						<div className="time-content">
							<span>Время обслуживания</span>
							<strong>
								{startTime && endTime
									? `${startTime} — ${endTime}`
									: 'Время не выбрано'}
							</strong>
						</div>
						<span className="time-status">Выбрано</span>
					</div>
					<div className="section-divider" />
						*/}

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
							placeholder="Выберите автомобиль"
							noOptionsMessage={() => 'В гараже пока нет автомобилей'}
							styles={selectStyles}
							isSearchable
						/>
					</div>

					<div className="section-divider" />

					<div className="section-heading">
						
						<div>
							<h2>Услуги</h2>
							<p>Выберите необходимые работы</p>
						</div>
					</div>

					<div className="services-placeholder">
						<span className="placeholder-icon">+</span>
						<div>
							<strong>Тормозная система</strong>
							<p>Здесь появится перечень доступных услуг сервиса</p>
						</div>
					</div>
					<div className="services-placeholder">
						<span className="placeholder-icon">+</span>
						<div>
							<strong>Ходовая часть</strong>
							<p>Здесь появится перечень доступных услуг сервиса</p>
						</div>
					</div>
					<div className="services-placeholder">
						<span className="placeholder-icon">+</span>
						<div>
							<strong>Выбор услуг</strong>
							<p>Здесь появится перечень доступных услуг сервиса</p>
						</div>
					</div>
					<div className="services-placeholder">
						<span className="placeholder-icon">+</span>
						<div>
							<strong>Ежегодное ТО</strong>
							<p>Здесь появится перечень доступных услуг сервиса</p>
						</div>
					</div>

					<div className="form-footer">
						<Link to="/account/entry" className="back-button">
							Назад
						</Link>
						<button type="button" className="submit-button" onClick={() => alert('Запись оформлена!')}>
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
			radial-gradient(ellipse at 15% 15%, rgba(253,184,19,0.07), transparent 38%),
			radial-gradient(ellipse at 85% 85%, rgba(237,28,36,0.045), transparent 35%);
	}

	.top-bar {
		position: relative;
		z-index: 1;
		display: flex;
		align-items: center;
		justify-content: space-between;
		max-width: 1200px;
		margin: 0 auto;
		padding-bottom: 24px;
		border-bottom: 1px solid rgba(255,255,255,0.08);
	}

	.user-info {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 8px 14px 8px 8px;
		background: rgba(255,255,255,0.045);
		border: 1px solid rgba(255,255,255,0.08);
		border-radius: 30px;
	}

	.user-avatar {
		display: grid;
		place-items: center;
		width: 34px;
		height: 34px;
		border-radius: 50%;
		background: linear-gradient(135deg, #fdb813, #d98b00);
		color: #191a20;
		font-weight: 800;
	}

	.user-login {
		font-size: 13px;
		color: #d7d7dc;
	}

	.form-wrapper {
		position: relative;
		z-index: 1;
		max-width: 780px;
		margin: 55px auto 30px;
	}

	.form-heading {
		margin-bottom: 28px;
	}

	.eyebrow {
		color: #fdb813;
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 3px;
	}

	.form-heading h1 {
		margin: 12px 0 8px;
		font-size: clamp(28px, 4vw, 38px);
		font-weight: 700;
		letter-spacing: -1px;
	}

	.form-heading p {
		margin: 0;
		color: #92949e;
		font-size: 14px;
		line-height: 1.6;
	}

	.form-card {
		padding: 32px;
		background: linear-gradient(
			145deg,
			rgba(255,255,255,0.075),
			rgba(255,255,255,0.025)
		);
		border: 1px solid rgba(255,255,255,0.11);
		border-radius: 22px;
		box-shadow: 0 25px 70px rgba(0,0,0,0.3);
		backdrop-filter: blur(20px);
		-webkit-backdrop-filter: blur(20px);
	}

	.section-heading {
		display: flex;
		align-items: center;
		gap: 15px;
		margin-bottom: 22px;
	}

	.section-heading h2 {
		margin: 0 0 5px;
		font-size: 17px;
		font-weight: 650;
	}

	.section-heading p {
		margin: 0;
		color: #858791;
		font-size: 12px;
	}

	.appointment-time {
		display: flex;
		align-items: center;
		gap: 15px;
		padding: 18px;
		border: 1px solid rgba(253,184,19,0.18);
		border-radius: 14px;
		background: rgba(253,184,19,0.055);
	}

	.time-icon {
		display: grid;
		place-items: center;
		width: 42px;
		height: 42px;
		border-radius: 12px;
		background: rgba(253,184,19,0.14);
		color: #fdb813;
		font-size: 26px;
	}

	.time-content {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	.time-content span {
		color: #92949e;
		font-size: 11px;
	}

	.time-content strong {
		color: #fdb813;
		font-size: 19px;
		letter-spacing: 0.5px;
	}

	.time-status {
		margin-left: auto;
		padding: 6px 10px;
		border-radius: 20px;
		background: rgba(253,184,19,0.12);
		color: #fdb813;
		font-size: 10px;
	}

	.section-divider {
		height: 1px;
		margin: 28px 0;
		background: rgba(255,255,255,0.08);
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.field label {
		color: #c5c6cc;
		font-size: 13px;
		font-weight: 600;
	}

	.services-placeholder {
		display: flex;
		align-items: center;
		gap: 15px;
		padding: 18px;
		border: 1px dashed rgba(255,255,255,0.16);
		border-radius: 14px;
		background: rgba(255,255,255,0.02);
	}

	.placeholder-icon {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		border-radius: 12px;
		background: rgba(255,255,255,0.06);
		color: #fdb813;
		font-size: 24px;
	}

	.services-placeholder strong {
		font-size: 13px;
	}

	.services-placeholder p {
		margin: 5px 0 0;
		color: #858791;
		font-size: 11px;
	}

	.form-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 15px;
		margin-top: 32px;
	}

	.back-button {
		color: #a4a5ad;
		font-size: 13px;
		text-decoration: none;
		transition: color 0.2s ease;
	}

	.back-button:hover {
		color: #fff;
	}

	.submit-button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 18px;
		min-height: 50px;
		padding: 0 22px;
		border: none;
		border-radius: 12px;
		background: linear-gradient(135deg, #fdb813, #e99c00);
		color: #191a20;
		font-size: 13px;
		font-weight: 800;
		cursor: pointer;
		box-shadow: 0 6px 22px rgba(253,184,19,0.17);
		transition: transform 0.2s ease, box-shadow 0.2s ease;
	}

	.submit-button:hover {
		transform: translateY(-2px);
		box-shadow: 0 9px 28px rgba(253,184,19,0.28);
	}

	.submit-button span {
		font-size: 18px;
	}

	.footer-note {
		margin-top: 24px;
		color: #656771;
		font-size: 10px;
		text-align: center;
		letter-spacing: 0.4px;
	}

	.footer-note span {
		padding: 0 5px;
		color: #fdb813;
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

		.user-login {
			max-width: 100px;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		.time-status {
			display: none;
		}

		.form-footer {
			align-items: stretch;
			flex-direction: column-reverse;
		}

		.submit-button {
			width: 100%;
		}

		.back-button {
			padding: 8px;
			text-align: center;
		}
	}
`;
