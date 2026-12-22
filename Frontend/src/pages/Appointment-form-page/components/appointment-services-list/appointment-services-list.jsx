
/* eslint-disable react-refresh/only-export-components */

import { FiList } from 'react-icons/fi';
import { Link } from 'react-router';
import styled from 'styled-components';

const AppointmentServicesListContainer = ({ className, servicesData }) => {
	if (!Array.isArray(servicesData)) return null;

	return (
		<div className={className}>
			<div className="section-heading">
				<div>
					<h2>Выбранные работы</h2>
					<p>Состав услуг для обслуживания автомобиля</p>
				</div>
			</div>

			<ul className="services-list">
				{servicesData.length === 0 ? (
					<li className="empty-state">
						<div className="empty-icon">
							<FiList />
						</div>

						<div className="empty-content">
							<h3>Услуги не выбраны</h3>
							<p>Добавьте необходимые работы для оформления записи.</p>

							<Link to="/account/services">
								Перейти к услугам <span>→</span>
							</Link>
						</div>
					</li>
				) : (
					servicesData.map(({ _id, name, duration, price }) => (
						<li className="work-item" key={_id}>
							<div className="work-info">
								<span className="card-label">ВЫБРАННАЯ РАБОТА</span>
								<h3>{name}</h3>
							</div>

							<div className="work-details">
								<span className="duration">{duration} мин.</span>
								<strong>{price.toLocaleString('ru-RU')} ₽</strong>
							</div>
						</li>
					))
				)}
			</ul>
		</div>
	);
};

export const AppointmentServicesList = styled(AppointmentServicesListContainer)`
	width: 100%;

	.section-heading {
		display: flex;
		align-items: center;
		gap: 15px;
		margin-bottom: 18px;

		h2 {
			margin: 0 0 5px;
			color: #f0f0f2;
			font-size: 17px;
			font-weight: 650;
		}

		p {
			margin: 0;
			color: #858791;
			font-size: 12px;
		}
	}

	.services-list {
		display: flex;
		flex-direction: column;
		gap: 10px;

		width: 100%;
		padding: 0;
		margin: 0;

		list-style: none;
	}

	.work-item {
		display: flex;
		align-items: center;
		gap: 16px;

		min-width: 0;
		padding: 17px 19px;

		background: linear-gradient(135deg, rgba(39, 41, 49, 0.88), rgba(29, 31, 38, 0.94));
		border: 1px solid rgba(255, 255, 255, 0.07);
		border-radius: 14px;

		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.025);

		transition:
			border-color 0.2s ease,
			background 0.2s ease,
			box-shadow 0.2s ease;

		&:hover {
			border-color: rgba(253, 184, 19, 0.25);
			background: linear-gradient(135deg, rgba(43, 45, 53, 0.95), rgba(32, 34, 41, 0.98));
		}
	}

	.work-info {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: 5px;
		min-width: 0;

		h3 {
			margin: 0;
			color: #e8e9ed;
			font-size: 15px;
			font-weight: 600;
			line-height: 1.4;
		}
	}

	.card-label {
		color: rgba(253, 184, 19, 0.7);
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 1.3px;
	}

	.work-details {
		display: flex;
		flex-shrink: 0;
		flex-direction: column;
		align-items: flex-end;
		gap: 6px;

		strong {
			color: #fdb813;
			font-size: 15px;
			font-weight: 700;
			white-space: nowrap;
		}
	}

	.duration {
		color: #92949e;
		font-size: 12px;
	}

	.empty-state {
		display: flex;
		align-items: center;
		gap: 16px;

		padding: 22px 20px;

		background: rgba(255, 255, 255, 0.025);
		border: 1px dashed rgba(255, 255, 255, 0.14);
		border-radius: 14px;
	}

	.empty-icon {
		display: grid;
		flex-shrink: 0;
		place-items: center;

		width: 44px;
		height: 44px;

		background: rgba(253, 184, 19, 0.09);
		border-radius: 12px;

		color: #fdb813;
		font-size: 22px;
	}

	.empty-content {
		display: flex;
		flex-direction: column;
		gap: 6px;

		h3 {
			margin: 0;
			color: #e8e9ed;
			font-size: 14px;
			font-weight: 600;
		}

		p {
			margin: 0;
			color: #858791;
			font-size: 12px;
			line-height: 1.5;
		}

		a {
			display: inline-flex;
			align-items: center;
			gap: 8px;

			width: fit-content;
			margin-top: 5px;

			color: #fdb813;
			font-size: 12px;
			font-weight: 600;
			text-decoration: none;

			transition: color 0.2s ease;

			&:hover {
				color: #ffd15c;
			}

			&:focus-visible {
				outline: 2px solid #fdb813;
				outline-offset: 4px;
				border-radius: 2px;
			}
		}
	}

	@media (max-width: 600px) {
		.work-item {
			gap: 12px;
			padding: 14px;
		}

		.work-info h3 {
			font-size: 13px;
		}

		.work-details strong {
			font-size: 14px;
		}

		.empty-state {
			padding: 17px 14px;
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
