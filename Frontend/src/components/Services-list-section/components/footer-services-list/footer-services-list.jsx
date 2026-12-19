
/* eslint-disable react-refresh/only-export-components */
import { FiArrowRight, FiClock, FiCreditCard } from 'react-icons/fi';
import { Link } from 'react-router';
import { printTime } from '../../../../utils';
import styled from 'styled-components';

const FooterServicesListContainer = ({
	className,
	totalCost,
	totalDuration,
	selectedWorksId,
}) => {
	return (
		<footer className={className}>
			<div className="selection-info">
				<span className="selection-count">{selectedWorksId.length}</span>

				<div className="selection-description">
					<strong>Выбрано работ</strong>
					<small>Отметьте необходимые позиции в списке</small>
				</div>
			</div>

			<div className="selection-totals">
				<div className="total-item">
					<span className="total-icon">
						<FiCreditCard />
					</span>
					<div className="total-info">
						<small>Итоговая стоимость</small>
						<strong>{totalCost.toLocaleString('ru-RU')} ₽</strong>
					</div>
				</div>

				<div className="total-item">
					<span className="total-icon">
						<FiClock />
					</span>
					<div className="total-info">
						<small>Время выполнения</small>
						<strong>{printTime(totalDuration)}</strong>
					</div>
				</div>
			</div>

			{selectedWorksId.length > 0 ? (
				<Link to="/account/appointment_form/choose_day" className="add-works-button">
					<span>Перейти к записи</span>
					<FiArrowRight />
				</Link>
			) : (
				<span className="add-works-button disabled">
					<span>Выберите работы</span>
					<FiArrowRight />
				</span>
			)}
		</footer>
	);
};

export const FooterServicesList = styled(FooterServicesListContainer)`
	position: sticky;
	bottom: 15px;
	z-index: 5;

	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 24px;

	margin-top: 25px;
	padding: 17px 20px;

	border: 1px solid rgba(255, 255, 255, 0.1);
	border-radius: 16px;

	background: radial-gradient(ellipse at 10% 50%, rgba(253, 184, 19, 0.055), transparent 65%), rgba(29, 31, 38, 0.94);

	box-shadow:
		0 10px 35px rgba(0, 0, 0, 0.3),
		inset 0 1px 0 rgba(255, 255, 255, 0.035);

	backdrop-filter: blur(18px);
	-webkit-backdrop-filter: blur(18px);

	.selection-info {
		display: flex;
		align-items: center;
		gap: 13px;
		min-width: 0;
	}

	.selection-count {
		display: grid;
		place-items: center;
		flex-shrink: 0;

		width: 42px;
		height: 42px;

		border: 1px solid rgba(253, 184, 19, 0.3);
		border-radius: 12px;

		background: radial-gradient(circle, rgba(253, 184, 19, 0.15), transparent 75%), rgba(253, 184, 19, 0.05);

		color: #fdb813;
		font-size: 18px;
		font-weight: 750;
		font-variant-numeric: tabular-nums;
	}

	.selection-description {
		min-width: 0;

		strong,
		small {
			display: block;
		}

		strong {
			color: #f1f1f2;
			font-size: 13px;
			font-weight: 650;
		}

		small {
			margin-top: 5px;
			color: #858791;
			font-size: 11px;
			line-height: 1.4;
		}
	}

	.selection-totals {
		display: flex;
		align-items: center;
		gap: 24px;
		margin-left: auto;
	}

	.total-item {
		display: flex;
		align-items: center;
		gap: 11px;
		min-width: 0;
	}

	.total-icon {
		display: grid;
		place-items: center;
		flex-shrink: 0;

		width: 36px;
		height: 36px;

		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 10px;

		background: rgba(255, 255, 255, 0.035);
		color: #fdb813;

		font-size: 16px;
	}

	.total-info {
		display: flex;
		flex-direction: column;
		gap: 5px;

		small {
			color: #858791;
			font-size: 10px;
			white-space: nowrap;
		}

		strong {
			color: #f1f1f2;
			font-size: 14px;
			font-weight: 700;
			font-variant-numeric: tabular-nums;
			white-space: nowrap;
		}
	}

	.add-works-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 12px;
		flex-shrink: 0;

		min-height: 44px;
		padding: 0 20px;

		border: 1px solid #fdb813;
		border-radius: 11px;

		background: #fdb813;
		color: #191a20;

		font-size: 12px;
		font-weight: 750;

		cursor: pointer;

		transition:
			background 0.2s ease,
			box-shadow 0.2s ease,
			transform 0.2s ease,
			border-color 0.2s ease;

		&:not(.disabled):hover {
			border-color: #ffca43;
			background: #ffca43;
			box-shadow: 0 0 22px rgba(253, 184, 19, 0.2);
			transform: translateY(-2px);
		}

		&:not(.disabled):active {
			transform: translateY(0);
		}

		&:focus-visible {
			outline: 2px solid #fdb813;
			outline-offset: 4px;
		}

		&.disabled {
			border-color: rgba(255, 255, 255, 0.08);
			background: rgba(255, 255, 255, 0.06);
			color: #666873;
			cursor: not-allowed;
			box-shadow: none;
		}

		svg {
			flex-shrink: 0;
			font-size: 17px;
			transition: transform 0.2s ease;
		}

		&:not(.disabled):hover svg {
			transform: translateX(3px);
		}
	}

	@media (max-width: 900px) {
		flex-wrap: wrap;

		.selection-totals {
			order: 3;
			width: 100%;
			justify-content: space-between;
			margin: 0;
			padding-top: 14px;
			border-top: 1px solid rgba(255, 255, 255, 0.07);
		}
	}

	@media (max-width: 600px) {
		align-items: stretch;
		flex-direction: column;
		gap: 16px;

		padding: 16px;

		.selection-totals {
			order: initial;
			flex-direction: column;
			align-items: stretch;
			gap: 14px;
			padding-top: 14px;
		}

		.add-works-button {
			width: 100%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		&,
		* {
			transition: none !important;
		}
	}
`;