/* eslint-disable react-refresh/only-export-components */

import { Link } from 'react-router';
import { FiArrowLeft } from 'react-icons/fi';
import styled from 'styled-components';

const FormFooterContainer = ({ className, onSubmitAppointment, isLocalLoading }) => {
	return (
		<div className={className}>
			<div className="back-links">
				<Link to="/account/appointment_form/choose_day" className="back-button">
					<FiArrowLeft />К выбору даты
				</Link>

				<Link to="/account/services" className="back-button">
					<FiArrowLeft />
					Редактировать услуги
				</Link>
			</div>

			<button type="button" className="submit-button" onClick={onSubmitAppointment} disabled={isLocalLoading}>
				Разместить запись
				<span>→</span>
			</button>

			<p className="footer-note">
				VAG FAN SERVICE <span>•</span> Сервис и обслуживание автомобилей VAG
			</p>
			
		</div>
	);
};

export const FormFooter = styled(FormFooterContainer)`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 16px;
	margin-top: 28px;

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
			flex-shrink: 0;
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
		width: 100%;
		margin: 8px 0 0;

		color: #656771;
		font-size: 10px;
		line-height: 1.5;
		text-align: center;
		letter-spacing: 0.4px;

		span {
			padding: 0 5px;
			color: #fdb813;
		}
	}

	

	@media (max-width: 600px) {
		align-items: stretch;
		flex-direction: column-reverse;
		gap: 12px;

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

		.footer-note {
			margin-top: 4px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.back-button,
		.submit-button {
			transition: none;
		}
	}
`;
