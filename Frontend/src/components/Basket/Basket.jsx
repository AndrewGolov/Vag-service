/* eslint-disable react-refresh/only-export-components */
import { Link } from 'react-router';
import { FiShoppingCart, FiArrowRight, FiClipboard } from 'react-icons/fi';
import { useServicesData } from '../../hooks';
import { useDispatch, useSelector } from 'react-redux';
import { ServicesListSection } from '../Services-list-section/Services-list-section';
import { FooterServicesList } from '../Services-list-section/components/footer-services-list/footer-services-list';
import { calculationTotalPriceTime } from '../../utils';
import { deleteService } from '../../actions';
import styled from 'styled-components';
import { selectIsLoading } from '../../selector';
import { WheelLoader } from '../Wheel-loader/Wheel-loader';

const BasketContainer = ({ className }) => {
	const dispatch = useDispatch()
	const { addedServicesData } = useServicesData();
	const { totalCost, totalDuration } = calculationTotalPriceTime(addedServicesData)
	const selectedIds = addedServicesData.map((service) => service.id)
	const onDeleteFromBasket = (id) => dispatch(deleteService(id))
	const isLoading = useSelector(selectIsLoading)
	
	if(isLoading) return <WheelLoader/>
	return (
		<main className={className}>
			<header className="basket-header">
				<div className="header-icon">
					<FiShoppingCart />
				</div>

				<div className="header-content">
					<span className="eyebrow">VAG FAN SERVICE</span>
					<h1>Корзина услуг</h1>
					<p>Проверьте выбранные услуги перед оформлением записи.</p>
				</div>

				<span className="basket-counter">{addedServicesData.length}</span>
			</header>

			<section className="basket-section">
				<div className="section-heading">
					<div>
						<h2>Выбранные работы</h2>
						<span>Список услуг для вашего автомобиля</span>
					</div>
				</div>

				<ServicesListSection worksData={addedServicesData} selectedIds={selectedIds} onToggle={onDeleteFromBasket}>
					<div className="empty-state">
						<div className="empty-icon">
							<FiClipboard />
						</div>

						<h3>Корзина пока пуста</h3>

						<p>Вы ещё не добавили ни одной работы. Перейдите в каталог и выберите необходимые услуги.</p>

						<Link to="/account/services" className="catalog-link">
							<span>Перейти к услугам</span>
							<FiArrowRight />
						</Link>
					</div>
				</ServicesListSection>
				<FooterServicesList
				selectedWorks={addedServicesData}
				totalCost={totalCost}
				totalDuration={totalDuration}
			/>
			</section>
		</main>
	);
};

export const Basket = styled(BasketContainer)`
	width: 100%;
	max-width: 1100px;
	margin: 0 auto;
	padding-bottom: 35px;

	.basket-header {
		display: flex;
		align-items: center;
		gap: 18px;
		margin-bottom: 32px;
	}

	.header-icon {
		display: grid;
		place-items: center;
		flex-shrink: 0;

		width: 54px;
		height: 54px;

		border: 1px solid rgba(253, 184, 19, 0.25);
		border-radius: 15px;

		background: rgba(253, 184, 19, 0.07);
		color: #fdb813;

		font-size: 23px;
	}

	.header-content {
		flex: 1;
		min-width: 0;

		.eyebrow {
			color: rgba(253, 184, 19, 0.75);
			font-size: 10px;
			font-weight: 750;
			letter-spacing: 1.8px;
		}

		h1 {
			margin: 6px 0;
			color: #f1f1f2;
			font-size: 27px;
			font-weight: 700;
		}

		p {
			margin: 0;
			color: #858791;
			font-size: 13px;
			line-height: 1.5;
		}
	}

	.basket-counter {
		display: grid;
		place-items: center;
		flex-shrink: 0;

		min-width: 38px;
		height: 38px;
		padding: 0 10px;

		border: 1px solid rgba(253, 184, 19, 0.25);
		border-radius: 12px;

		background: rgba(253, 184, 19, 0.07);
		color: #fdb813;

		font-size: 15px;
		font-weight: 750;
		font-variant-numeric: tabular-nums;
	}

	.basket-section {
		padding: 22px;

		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 18px;

		background:
			radial-gradient(ellipse at 0% 0%, rgba(253, 184, 19, 0.035), transparent 55%), rgba(29, 31, 38, 0.65);

		box-shadow:
			0 10px 35px rgba(0, 0, 0, 0.16),
			inset 0 1px 0 rgba(255, 255, 255, 0.025);
	}

	.section-heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 20px;

		h2 {
			margin: 0;
			color: #e8e9ed;
			font-size: 17px;
			font-weight: 650;
		}

		span {
			display: block;
			margin-top: 6px;
			color: #858791;
			font-size: 11px;
		}
	}

	.empty-state {
		display: flex;
		align-items: center;
		flex-direction: column;
		justify-content: center;

		min-height: 280px;
		padding: 35px 20px;

		border: 1px dashed rgba(255, 255, 255, 0.1);
		border-radius: 14px;

		background: rgba(255, 255, 255, 0.015);
		text-align: center;
	}

	.empty-icon {
		display: grid;
		place-items: center;

		width: 62px;
		height: 62px;
		margin-bottom: 18px;

		border: 1px solid rgba(253, 184, 19, 0.2);
		border-radius: 18px;

		background: rgba(253, 184, 19, 0.06);
		color: rgba(253, 184, 19, 0.8);

		font-size: 25px;
	}

	.empty-state h3 {
		margin: 0;
		color: #e8e9ed;
		font-size: 17px;
		font-weight: 650;
	}

	.empty-state p {
		max-width: 360px;
		margin: 10px 0 20px;

		color: #858791;
		font-size: 12px;
		line-height: 1.6;
	}

	.catalog-link {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 10px;

		min-height: 40px;
		padding: 0 16px;

		border: 1px solid rgba(253, 184, 19, 0.35);
		border-radius: 10px;

		background: rgba(253, 184, 19, 0.07);
		color: #fdb813;

		font-size: 12px;
		font-weight: 650;
		text-decoration: none;

		transition:
			background 0.2s ease,
			border-color 0.2s ease,
			transform 0.2s ease;

		&:hover {
			border-color: #fdb813;
			background: rgba(253, 184, 19, 0.14);
			transform: translateY(-2px);
		}

		&:focus-visible {
			outline: 2px solid #fdb813;
			outline-offset: 3px;
		}

		svg {
			font-size: 15px;
			transition: transform 0.2s ease;
		}

		&:hover svg {
			transform: translateX(3px);
		}
	}

	@media (max-width: 600px) {
		.basket-header {
			gap: 12px;
			margin-bottom: 22px;
		}

		.header-icon {
			width: 44px;
			height: 44px;
			font-size: 19px;
		}

		.header-content {
			h1 {
				font-size: 21px;
			}

			p {
				font-size: 11px;
			}
		}

		.basket-section {
			padding: 15px;
		}

		.section-heading h2 {
			font-size: 15px;
		}

		.empty-state {
			min-height: 250px;
			padding: 25px 15px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		&,
		* {
			transition: none !important;
		}
	}
`;
