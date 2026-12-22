/* eslint-disable react-refresh/only-export-components */
import { useSelector } from 'react-redux';
import { selectTotalCost, selectTotalDuration } from '../../../../selector';
import { FiCreditCard, FiClock, FiCalendar } from 'react-icons/fi';
import styled from 'styled-components';

const AppointmentInfoContainer = ({ className, appointmentTime }) => {
	const totalCost = useSelector(selectTotalCost);
	const totalDuration = useSelector(selectTotalDuration);

	return (
		<div className={className}>
			<>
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

				<div className="summary-item">
					<div className="summary-icon">
						<FiCalendar />
					</div>

					<div className="summary-content">
						<span className="summary-label">ДАТА ЗАПИСИ</span>
						<strong className="summary-value">{appointmentTime.date.split('-').reverse().join('.')}</strong>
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
		</div>
	);
};

export const AppointmentInfo = styled(AppointmentInfoContainer)`
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 9px;
	margin-top: 20px;

	.summary-item {
		display: flex;
		align-items: center;
		gap: 11px;
		min-width: 0;
		padding: 12px 14px;

		background: linear-gradient(135deg, rgba(39, 41, 49, 0.8), rgba(29, 31, 38, 0.9));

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
	@media (max-width: 600px) {
		padding: 16px;

		grid-template-columns: 1fr;
		gap: 8px;

		.summary-item {
			padding: 11px 13px;
		}
	}
`;
