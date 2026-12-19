
/* eslint-disable react-refresh/only-export-components */
import { useDispatch, useSelector } from 'react-redux';
import { FiPlus, FiMinus } from 'react-icons/fi';
import { calculationTotalPriceTime } from '../../utils';
import { addService, deleteService } from '../../actions';
import { selectSelectedWorksId } from '../../selector';
import { FooterServicesList } from './components';
import styled from 'styled-components';

const ServicesListSectionContainer = ({ className, worksData, children }) => {
	const dispatch = useDispatch();
	const selectedServices = useSelector(selectSelectedWorksId);

	if (!Array.isArray(worksData)) return null;

	const { totalCost, totalDuration } = calculationTotalPriceTime({
		works: worksData,
		selectedWorksId: selectedServices,
	});

	const onClickSelect = (id) => {
		const isSelected = selectedServices.includes(id);
		isSelected ? dispatch(deleteService(id)) : dispatch(addService(id));
	};

	return (
		<>
			<ul className={className}>
				{worksData.length === 0 ? (
					<li>{children}</li>
				) : (
					worksData.map(({ _id, name, duration, price }) => {
						const isSelected = selectedServices.includes(_id);

						return (
							<li className={`work-item ${isSelected ? 'selected' : ''}`} key={_id}>
								<button
									type="button"
									className="select-button"
									onClick={() => onClickSelect(_id)}
									aria-label={
										isSelected
											? `Убрать ${name} из списка`
											: `Добавить ${name} в список`
									}
								>
									{isSelected ? <FiMinus /> : <FiPlus />}
								</button>

								<div className="work-info">
									<span className="card-label">РАБОТА</span>
									<h3>{name}</h3>
								</div>

								<div className="work-details">
									<span className="duration">{duration} мин.</span>
									<strong>{price} ₽</strong>
								</div>
							</li>
						);
					})
				)}
			</ul>

			<FooterServicesList
				selectedWorksId={selectedServices}
				totalCost={totalCost}
				totalDuration={totalDuration}
			/>
		</>
	);
};

export const ServicesListSection = styled(ServicesListSectionContainer)`
	display: flex;
	flex-direction: column;
	gap: 10px;
	width: 100%;
	padding: 0;
	margin: 0;
	list-style: none;

	.work-item {
		display: flex;
		align-items: center;
		gap: 16px;
		min-width: 0;
		padding: 17px 19px;

		border: 1px solid rgba(255, 255, 255, 0.07);
		border-radius: 14px;

		background: linear-gradient(135deg, rgba(39, 41, 49, 0.88), rgba(29, 31, 38, 0.94));

		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.025);

		transition:
			border-color 0.2s ease,
			background 0.2s ease,
			box-shadow 0.2s ease;
	}

	.work-item:hover {
		border-color: rgba(253, 184, 19, 0.25);
		background: linear-gradient(135deg, rgba(43, 45, 53, 0.95), rgba(32, 34, 41, 0.98));
	}

	.work-item.selected {
		border-color: rgba(253, 184, 19, 0.35);
		background:
			radial-gradient(ellipse at 0% 50%, rgba(253, 184, 19, 0.07), transparent 65%), rgba(35, 36, 42, 0.96);

		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.035),
			0 4px 18px rgba(0, 0, 0, 0.12);
	}

	.select-button {
		display: flex;
		flex-shrink: 0;
		align-items: center;
		justify-content: center;

		width: 38px;
		height: 38px;
		padding: 0;

		border: 1px solid rgba(253, 184, 19, 0.3);
		border-radius: 11px;

		background: rgba(253, 184, 19, 0.07);
		color: #fdb813;

		font-size: 19px;
		cursor: pointer;

		transition:
			background 0.2s ease,
			border-color 0.2s ease,
			color 0.2s ease,
			transform 0.2s ease;
	}

	.select-button:hover {
		background: #fdb813;
		border-color: #fdb813;
		color: #191a20;
		transform: translateY(-1px);
	}

	.select-button:active {
		transform: scale(0.94);
	}

	.work-item.selected .select-button {
		background: #fdb813;
		border-color: #fdb813;
		color: #191a20;
	}

	.work-item.selected .select-button:hover {
		background: #e6a500;
		border-color: #e6a500;
	}

	.select-button:focus-visible {
		outline: 2px solid #fdb813;
		outline-offset: 3px;
	}

	.work-info {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: 5px;
		min-width: 0;
	}

	.card-label {
		color: rgba(253, 184, 19, 0.7);
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 1.3px;
	}

	.work-info h3 {
		margin: 0;
		color: #e8e9ed;
		font-size: 15px;
		font-weight: 600;
		line-height: 1.4;
	}

	.work-details {
		display: flex;
		flex-shrink: 0;
		align-items: flex-end;
		flex-direction: column;
		gap: 6px;
	}

	.duration {
		color: #92949e;
		font-size: 12px;
	}

	.work-details strong {
		color: #fdb813;
		font-size: 15px;
		font-weight: 700;
		white-space: nowrap;
	}

	@media (max-width: 600px) {
		.work-item {
			gap: 12px;
			padding: 14px;
		}

		.select-button {
			width: 35px;
			height: 35px;
		}

		.work-info h3 {
			font-size: 13px;
		}

		.work-details strong {
			font-size: 14px;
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