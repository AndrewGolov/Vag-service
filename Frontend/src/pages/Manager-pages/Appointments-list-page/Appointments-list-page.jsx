/* eslint-disable react-refresh/only-export-components */
import { useSelector } from 'react-redux';
import { AppointmentsList } from './components';
import styled from 'styled-components';
import { selectAppointmentsData, selectIsLoading } from '../../../selector';
import { WheelLoader } from '../../../components';

const AppointmentsListPageContainer = ({ className }) => {
	/* TODO Позднее записи будут отображаться в календарной сетке */
	const appData = useSelector(selectAppointmentsData);
	const isLoading = useSelector(selectIsLoading);

	if (isLoading) return <WheelLoader />;

	return (
		<div className={className}>
			<header className="page-header">
				<div className="header-title">
					<span className="header-subtitle">VAG FAN SERVICE</span>
					<h1>Актуальный список записей</h1>
					<p>Управление клиентскими записями на обслуживание</p>
				</div>
				<div className="header-counter">
					<span className="counter-value">{appData.length}</span>
					<span className="counter-label">Всего записей</span>
				</div>
			</header>

			<div className="header-divider" />

			<section className="appointments-section">
				<AppointmentsList listData={appData} />
			</section>
		</div>
	);
};

export const AppointmentsListPage = styled(AppointmentsListPageContainer)`
	width: 100%;
	min-height: 100%;
	padding: 28px;
	color: #f1f1f3;

	background: radial-gradient(ellipse at 10% 0%, rgba(253, 184, 19, 0.045), transparent 42%);

	.page-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		margin-bottom: 24px;
	}

	.header-title {
		display: flex;
		flex-direction: column;
		gap: 7px;

		h1 {
			margin: 0;
			color: #f1f1f3;
			font-size: clamp(21px, 2.2vw, 27px);
			font-weight: 700;
			letter-spacing: -0.5px;
		}

		p {
			margin: 0;
			color: #858791;
			font-size: 13px;
		}
	}

	.header-subtitle {
		color: #fdb813;
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 2px;
	}

	.header-counter {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 10px 15px;

		background: rgba(255, 255, 255, 0.035);
		border: 1px solid rgba(255, 255, 255, 0.09);
		border-radius: 12px;
		backdrop-filter: blur(12px);
	}

	.counter-value {
		color: #fdb813;
		font-size: 22px;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.counter-label {
		color: #a0a1a9;
		font-size: 12px;
	}

	.header-divider {
		width: 100%;
		height: 1px;
		margin-bottom: 24px;

		background: linear-gradient(90deg, rgba(253, 184, 19, 0.45), rgba(255, 255, 255, 0.08) 55%, transparent);
	}

	.appointments-section {
		width: 100%;
	}

	@media (max-width: 600px) {
		padding: 18px 12px;

		.page-header {
			align-items: flex-start;
		}

		.header-title {
			h1 {
				font-size: 20px;
			}

			p {
				max-width: 230px;
				line-height: 1.5;
			}
		}

		.header-counter {
			gap: 7px;
			padding: 8px 10px;
		}

		.counter-value {
			font-size: 18px;
		}

		.counter-label {
			font-size: 10px;
		}
	}
`;
