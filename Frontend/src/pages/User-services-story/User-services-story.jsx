/* eslint-disable react-refresh/only-export-components */

import { useSelector } from 'react-redux';
import { selectUser } from '../../selector';
import { AppointmentsList } from '../../components';
import { ROLE } from '../../constants';
import { checkAccess, printUserStatus } from '../../utils';
import styled from 'styled-components';

const UserServicesStoryContainer = ({ className }) => {
	const { roleId, appointments, login } = useSelector(selectUser);

	return (
		<main className={className}>
			<section className="profile-section">
				<div className="profile-avatar">{login?.charAt(0).toUpperCase() || '?'}</div>

				<div className="profile-info">
					<span className="profile-caption">Личный кабинет</span>
					<h1>{login}</h1>
					<div className="profile-status">
						<span className="status-indicator" />
						{printUserStatus(roleId)}
					</div>
				</div>

				<div className="profile-decoration">VAG</div>
			</section>

			<section className="appointments-section">
				<div className="section-heading">
					<div>
						<span className="section-caption">История обслуживания</span>
						<h2>Мои записи</h2>
					</div>

					<span className="appointments-count">{appointments?.length || 0}</span>
				</div>

				<AppointmentsList
					listData={appointments}
					canChange={!checkAccess([ROLE.ADMIN, ROLE.MANAGER], roleId)}
				/>
			</section>
		</main>
	);
};

export const UserServicesStory = styled(UserServicesStoryContainer)`
	width: 100%;
	max-width: 1440px;
	min-height: 70vh;
	margin: 0 auto;
	padding: 42px 42px 60px;

	/* Профиль */

	.profile-section {
		position: relative;
		display: flex;
		align-items: center;
		gap: 25px;
		min-height: 175px;
		padding: 30px 36px;
		margin-bottom: 48px;
		overflow: hidden;

		background:
			radial-gradient(ellipse at 5% 50%, rgba(253, 184, 19, 0.12), transparent 48%),
			linear-gradient(135deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.018));

		border: 1px solid rgba(255, 255, 255, 0.11);
		border-radius: 16px;
		box-shadow:
			0 12px 35px rgba(0, 0, 0, 0.2),
			inset 0 1px 0 rgba(255, 255, 255, 0.06);

		backdrop-filter: blur(18px);
		-webkit-backdrop-filter: blur(18px);

		&::before {
			position: absolute;
			top: 0;
			left: 0;
			width: 4px;
			height: 100%;
			content: '';
			background: linear-gradient(180deg, #fdb813, rgba(253, 184, 19, 0.1));
		}
	}

	.profile-avatar {
		position: relative;
		z-index: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100px;
		height: 100px;
		flex-shrink: 0;

		color: #fdb813;
		font-size: 42px;
		font-weight: 800;
		letter-spacing: -2px;

		background: linear-gradient(145deg, rgba(253, 184, 19, 0.2), rgba(253, 184, 19, 0.035));

		border: 1px solid rgba(253, 184, 19, 0.4);
		border-radius: 13px;

		box-shadow:
			0 0 30px rgba(253, 184, 19, 0.09),
			inset 0 1px 0 rgba(255, 255, 255, 0.12);
	}

	.profile-info {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 9px;
		min-width: 0;
	}

	.profile-caption,
	.section-caption {
		color: #858791;
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 2px;
		text-transform: uppercase;
	}

	.profile-info h1 {
		margin: 0;
		color: #f1f1f3;
		font-size: clamp(22px, 3vw, 29px);
		font-weight: 700;
		letter-spacing: 0.5px;
		overflow-wrap: anywhere;
	}

	.profile-status {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		padding: 7px 12px;

		color: #fdb813;
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.7px;
		text-transform: uppercase;

		background: rgba(253, 184, 19, 0.09);
		border: 1px solid rgba(253, 184, 19, 0.2);
		border-radius: 5px;
	}

	.status-indicator {
		width: 6px;
		height: 6px;
		flex-shrink: 0;
		background: currentColor;
		border-radius: 50%;
		box-shadow: 0 0 8px currentColor;
	}

	.profile-decoration {
		position: absolute;
		right: 35px;
		bottom: -29px;
		color: rgba(255, 255, 255, 0.025);
		font-size: 130px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: -8px;
		pointer-events: none;
		user-select: none;
	}

	/* Записи */

	.appointments-section {
		width: 100%;
	}

	.section-heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		margin-bottom: 25px;
	}

	.section-heading h2 {
		position: relative;
		width: fit-content;
		margin: 8px 0 0;
		padding-bottom: 12px;
		color: #f1f1f3;
		font-size: clamp(21px, 3vw, 27px);
		font-weight: 700;
		letter-spacing: 0.8px;
		text-transform: uppercase;

		&::after {
			position: absolute;
			bottom: 0;
			left: 0;
			width: 60%;
			height: 3px;
			content: '';
			background: linear-gradient(90deg, #fdb813, transparent);
			border-radius: 3px;
		}
	}

	.appointments-count {
		display: flex;
		align-items: center;
		justify-content: center;
		min-width: 38px;
		height: 38px;
		padding: 0 10px;

		color: #fdb813;
		font-size: 14px;
		font-weight: 700;

		background: rgba(253, 184, 19, 0.08);
		border: 1px solid rgba(253, 184, 19, 0.2);
		border-radius: 8px;
	}

	/* Адаптивность */

	@media (max-width: 768px) {
		padding: 30px 20px 45px;

		.profile-section {
			min-height: 145px;
			gap: 20px;
			padding: 24px;
			margin-bottom: 38px;
		}

		.profile-avatar {
			width: 78px;
			height: 78px;
			font-size: 34px;
		}

		.profile-decoration {
			right: 15px;
			font-size: 100px;
		}
	}

	@media (max-width: 480px) {
		padding: 24px 14px 35px;

		.profile-section {
			gap: 15px;
			min-height: 125px;
			padding: 20px 17px;
			margin-bottom: 34px;
			border-radius: 12px;
		}

		.profile-avatar {
			width: 65px;
			height: 65px;
			font-size: 29px;
			border-radius: 10px;
		}

		.profile-info {
			gap: 7px;
		}

		.profile-info h1 {
			font-size: 19px;
		}

		.profile-caption,
		.section-caption {
			font-size: 9px;
			letter-spacing: 1.3px;
		}

		.profile-status {
			padding: 6px 9px;
			font-size: 9px;
		}

		.profile-decoration {
			right: 8px;
			bottom: -15px;
			font-size: 75px;
		}

		.section-heading {
			margin-bottom: 20px;
		}

		.section-heading h2 {
			font-size: 21px;
		}
	}
`;
