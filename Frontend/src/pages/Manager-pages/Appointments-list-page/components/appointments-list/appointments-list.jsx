/* eslint-disable react-refresh/only-export-components */
import { printTime } from '../../../../../utils';
import styled from 'styled-components';

const AppointmentsListContainer = ({ className, listData = [] }) => {
	return (
		<ul className={className}>
			{listData.length === 0 ? (
				<li className="empty-list">Список записей пока пуст</li>
			) : (
				listData.map(
					({ _id, date, user, duration, startTime, endTime, status, car, totalCost, services = [] }) => (
						<li className="appointment-card" key={_id}>
							{/* Краткая информация */}
							<header className="appointment-header">
								<div className="date-time">
									<span className="date">{date.split('-').reverse().join('.')}</span>
									<span className="time">
										{startTime} — {endTime}
									</span>
								</div>

								<div className="header-details">
									<div className="header-detail">
										<span className="detail-label">Длительность</span>
										<span className="detail-value">{printTime(duration)}</span>
									</div>

									<div className="header-detail">
										<span className="detail-label">Стоимость</span>
										<span className="detail-value cost">{totalCost} руб.</span>
									</div>
								</div>

								<div className="appointment-status">
									<span className="status-label">Статус записи</span>
									<span className="status-value" data-status={status}>
										<span className="status-indicator" />
										{status}
									</span>
								</div>
							</header>

							{/* Основная информация */}
							<div className="appointment-body">
								<div className="info-section client-section">
									<h3 className="section-title">Клиент</h3>
									<div className="section-content">
										<span className="client-login">{user?.login || 'Не указан'}</span>
									</div>
								</div>

								<div className="info-section car-section">
									<h3 className="section-title">Автомобиль</h3>
									<div className="section-content">
										<span className="car-name">
											{car?.brand} {car?.model}
										</span>
										<div className="car-details">
											<span>Гос. номер: {car?.regNum || '—'}</span>
											<span>VIN: {car?.vin || '—'}</span>
											<span>Год: {car?.year || '—'}</span>
											<span>Цвет: {car?.bodyColor || '—'}</span>
										</div>
									</div>
								</div>

								<div className="info-section services-section">
									<h3 className="section-title">
										Выбранные работы
										<span className="services-count">{services.length}</span>
									</h3>

									<ul className="services-list">
										{services.map((service) => (
											<li key={service._id}>
												<span className="service-marker" />
												<span className="service-name">{service.name}</span>
											</li>
										))}
									</ul>
								</div>
							</div>
						</li>
					),
				)
			)}
		</ul>
	);
};

export const AppointmentsList = styled(AppointmentsListContainer)`
	display: flex;
	flex-direction: column;
	gap: 16px;
	width: 100%;
	padding: 0;
	margin: 0;
	list-style: none;

	.appointment-card {
		overflow: hidden;
		background: linear-gradient(145deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.015));
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 15px;
		box-shadow: 0 5px 18px rgba(0, 0, 0, 0.12);

		transition:
			border-color 0.2s ease,
			background 0.2s ease;

		&:hover {
			border-color: rgba(253, 184, 19, 0.25);
			background: linear-gradient(145deg, rgba(253, 184, 19, 0.045), rgba(255, 255, 255, 0.02));
		}
	}

	/* Header */

	.appointment-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 24px;
		padding: 18px 22px;
		background: rgba(0, 0, 0, 0.13);
		border-bottom: 1px solid rgba(255, 255, 255, 0.07);
	}

	.date-time {
		display: flex;
		flex-direction: column;
		gap: 6px;
		min-width: 130px;
	}

	.date {
		color: #fdb813;
		font-size: 17px;
		font-weight: 700;
		letter-spacing: 0.4px;
	}

	.time {
		color: #f1f1f3;
		font-size: 14px;
		font-weight: 600;
	}

	.header-details {
		display: flex;
		align-items: center;
		gap: 30px;
	}

	.header-detail {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.detail-label,
	.status-label {
		color: #858791;
		font-size: 10px;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.7px;
	}

	.detail-value {
		color: #e5e5e8;
		font-size: 14px;
		font-weight: 600;
	}

	.detail-value.cost {
		color: #fdb813;
	}

	.appointment-status {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 7px;
		flex-shrink: 0;
	}

	.status-value {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 7px 12px;
		color: #fdb813;
		font-size: 12px;
		font-weight: 600;
		background: rgba(253, 184, 19, 0.09);
		border: 1px solid rgba(253, 184, 19, 0.2);
		border-radius: 20px;
	}

	.status-indicator {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: currentColor;
		box-shadow: 0 0 8px currentColor;
	}

	.status-value[data-status='awaiting'] {
		color: #fdb813;
	}

	/* Основной блок */

	.appointment-body {
		display: grid;
		grid-template-columns: minmax(140px, 0.7fr) minmax(220px, 1fr) minmax(240px, 1.3fr);
		gap: 24px;
		padding: 22px;
	}

	.info-section {
		display: flex;
		flex-direction: column;
		gap: 12px;
		min-width: 0;
	}

	.section-title {
		display: flex;
		align-items: center;
		gap: 9px;
		margin: 0;
		color: #858791;
		font-size: 11px;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.8px;
	}

	.section-content {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.client-login,
	.car-name {
		color: #f1f1f3;
		font-size: 14px;
		font-weight: 600;
		overflow-wrap: anywhere;
	}

	.car-details {
		display: flex;
		flex-direction: column;
		gap: 7px;
		color: #a0a1a9;
		font-size: 12px;
	}

	/* Список работ */

	.services-count {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 20px;
		height: 20px;
		padding: 0 5px;
		color: #fdb813;
		font-size: 10px;
		background: rgba(253, 184, 19, 0.1);
		border-radius: 6px;
	}

	.services-list {
		display: flex;
		flex-direction: column;
		gap: 9px;
		padding: 0;
		margin: 0;
		list-style: none;

		li {
			display: flex;
			align-items: flex-start;
			gap: 9px;
			color: #d7d7dc;
			font-size: 13px;
			line-height: 1.4;
		}
	}

	.service-marker {
		width: 6px;
		height: 6px;
		margin-top: 5px;
		flex-shrink: 0;
		background: #fdb813;
		border-radius: 50%;
		box-shadow: 0 0 7px rgba(253, 184, 19, 0.4);
	}

	.service-name {
		overflow-wrap: anywhere;
	}

	.empty-list {
		padding: 35px 20px;
		color: #858791;
		font-size: 14px;
		text-align: center;
		background: rgba(255, 255, 255, 0.025);
		border: 1px dashed rgba(255, 255, 255, 0.12);
		border-radius: 14px;
	}

	/* Адаптивность */

	@media (max-width: 900px) {
		.appointment-body {
			grid-template-columns: 1fr 1fr;
		}

		.services-section {
			grid-column: 1 / -1;
		}
	}

	@media (max-width: 650px) {
		.appointment-header {
			align-items: flex-start;
			flex-wrap: wrap;
			gap: 18px;
			padding: 16px;
		}

		.header-details {
			order: 3;
			justify-content: space-between;
			width: 100%;
			padding-top: 13px;
			border-top: 1px solid rgba(255, 255, 255, 0.07);
		}

		.appointment-status {
			margin-left: auto;
		}

		.appointment-body {
			grid-template-columns: 1fr;
			gap: 22px;
			padding: 18px 16px;
		}

		.services-section {
			grid-column: auto;
		}
	}
`;
