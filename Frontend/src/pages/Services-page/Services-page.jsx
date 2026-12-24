/* eslint-disable react-refresh/only-export-components */
import { Link } from 'react-router';
import { useState } from 'react';
import { FiPlus, FiArrowUpRight, FiList } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { selectIsLoading, selectSelectedWorksId } from '../../selector';
import { useDebounce, useServicesData } from '../../hooks';
import { WheelLoader, ServicesListSection } from '../../components';
import { deleteService, addService } from '../../actions';
import { ServicesHeader, SearchSection, EmptyGroups } from './components';
import { FooterServicesList } from '../../components';
import styled from 'styled-components';

const ServicesPageContainer = ({ className }) => {
	const [searchService, setSearchService] = useState('');
	const requestDebounce = useDebounce(searchService, 800).trim() || '';

	const isLoading = useSelector(selectIsLoading);
	const addedServicesId = useSelector(selectSelectedWorksId);

	const dispatch = useDispatch();
	const { complexes, works,totalCost,totalDuration } = useServicesData(requestDebounce);

	const onSearchChange = ({ target }) => {
		setSearchService(target.value);
	};

	const onClearSearchLabel = () => setSearchService('');

	const onToggleServiceItem = (id) => {
		const isSelected = addedServicesId.includes(id);

		isSelected ? dispatch(deleteService(id)) : dispatch(addService(id));
	};

	return (
		<main className={className}>
			<ServicesHeader />

			{/* TODO PRIVATE CONTENT */}
			<section className="management-panel">
				<div className="management-actions">
					<Link to="/account/services/add" className="utility-link">
						<FiPlus />
						<span>Добавить услугу</span>
						<FiArrowUpRight className="link-arrow" />
					</Link>

					<Link to="/account/services/add_complex" className="utility-link">
						<FiPlus />
						<span>Добавить комплекс работ</span>
						<FiArrowUpRight className="link-arrow" />
					</Link>
				</div>
			</section>
			{/* TODO PRIVATE CONTENT */}

			<div className="catalog-toolbar">
				<div className="search-wrapper">
					<SearchSection
						clearSearchLabel={onClearSearchLabel}
						onSearchChange={onSearchChange}
						searchWork={searchService}
					/>
				</div>

				<Link to="/account/services/all_works" className="utility-link all-works-link">
					<FiList />
					<span>Все работы</span>
					<FiArrowUpRight className="link-arrow" />
				</Link>
			</div>

			<section className="services-section">
				<div className="section-heading">
					<div>
						<span className="section-eyebrow">{requestDebounce ? 'РЕЗУЛЬТАТЫ ПОИСКА' : 'КАТАЛОГ'}</span>

						<h2>{requestDebounce ? 'Найденные работы и комплексы' : 'Комплексы работ'}</h2>
					</div>
				</div>

				{isLoading ? (
					<div className="slots-loader-overlay">
						<WheelLoader text="Выполняется поиск..." />
					</div>
				) : requestDebounce ? (
					works.length === 0 && complexes.length === 0 ? (
						<EmptyGroups requestDebounce={requestDebounce} />
					) : (
						<div className="search-results">
							{works.length > 0 && (
								<div className="search-group">
									<h3>Работы</h3>

									<ServicesListSection
										worksData={works}
										onToggle={onToggleServiceItem}
										selectedIds={addedServicesId}
									/>
								</div>
							)}

							{complexes.length > 0 && (
								<div className="search-group complexes-group">
									<h3>Комплексы работ</h3>

									<div className="complexes-panel">
										<div className="complexes-caption">
											<span>ГОТОВЫЕ КОМПЛЕКСЫ ОБСЛУЖИВАНИЯ</span>
											<p>Комплексные предложения VAG FAN SERVICE</p>
										</div>

										<div className="services-grid">
											<ServicesListSection
												worksData={complexes}
												onToggle={onToggleServiceItem}
												selectedIds={addedServicesId}
											/>
										</div>
									</div>
								</div>
							)}
						</div>
					)
				) : complexes.length === 0 ? (
					<EmptyGroups requestDebounce={requestDebounce} />
				) : (
					<div className="complexes-panel">
						<div className="complexes-caption">
							<span>ГОТОВЫЕ КОМПЛЕКСЫ ОБСЛУЖИВАНИЯ</span>
							<p>Комплексные предложения VAG FAN SERVICE</p>
						</div>

						<div className="services-grid">
							<ServicesListSection
								worksData={complexes}
								selectedIds={addedServicesId}
								onToggle={onToggleServiceItem}
							/>
						</div>
					</div>
				)}
				<FooterServicesList selectedWorks={addedServicesId} totalCost={totalCost} totalDuration={totalDuration} />
			</section>
		</main>
	);
};

export const ServicesPage = styled(ServicesPageContainer)`
	position: relative;
	min-height: 100vh;
	padding: 30px 24px 40px;
	color: #f1f1f2;

	.section-eyebrow {
		color: #fdb813;
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 2px;
	}

	/* Панель управления */

	.management-panel {
		display: flex;
		align-items: center;
		margin-bottom: 20px;
	}

	.management-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px;
	}

	/* Общие ссылки */

	.utility-link {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 9px;

		min-height: 39px;
		padding: 9px 13px;

		background: rgba(253, 184, 19, 0.045);
		border: 1px solid rgba(253, 184, 19, 0.2);
		border-radius: 10px;

		color: #c9cbd1;
		font-size: 12px;
		font-weight: 600;
		text-decoration: none;
		white-space: nowrap;

		transition:
			border-color 0.2s ease,
			background 0.2s ease,
			color 0.2s ease;

		svg:first-child {
			flex-shrink: 0;
			color: #fdb813;
			font-size: 15px;
		}

		.link-arrow {
			color: #858791;
			transition:
				transform 0.2s ease,
				color 0.2s ease;
		}

		&:hover {
			background: rgba(253, 184, 19, 0.09);
			border-color: rgba(253, 184, 19, 0.5);
			color: #fff;

			.link-arrow {
				transform: translate(2px, -2px);
				color: #fdb813;
			}
		}

		&:focus-visible {
			outline: 2px solid #fdb813;
			outline-offset: 3px;
		}
	}

	/* Поиск и переход ко всем работам */

	.catalog-toolbar {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 10px;

		width: 100%;
		margin-bottom: 30px;
	}

	.search-wrapper {
		width: 100%;
		min-width: 0;
	}

	.all-works-link {
		align-self: flex-start;
	}

	/* Каталог */

	.services-section {
		width: 100%;
		min-height: 100px;
	}

	.section-heading {
		margin-bottom: 19px;

		h2 {
			margin: 7px 0 0;
			color: #f1f1f2;
			font-size: 20px;
			font-weight: 650;
			letter-spacing: -0.3px;
		}
	}

	/* Комплексы работ */

	.complexes-panel {
		padding: 18px;

		background: linear-gradient(
			145deg,
			rgba(253, 184, 19, 0.055),
			rgba(255, 255, 255, 0.018)
		);

		border: 1px solid rgba(253, 184, 19, 0.17);
		border-radius: 15px;

		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);

		.work-item {
			background: linear-gradient(
				135deg,
				rgba(43, 41, 36, 0.92),
				rgba(29, 31, 38, 0.96)
			);

			border-color: rgba(253, 184, 19, 0.15);
		}

		.work-item:hover {
			border-color: rgba(253, 184, 19, 0.4);
		}

		.work-item.selected {
			background:
				radial-gradient(
					ellipse at 0% 50%,
					rgba(253, 184, 19, 0.1),
					transparent 65%
				),
				rgba(35, 36, 42, 0.96);

			border-color: rgba(253, 184, 19, 0.5);
		}
	}

	.complexes-caption {
		margin-bottom: 16px;
		padding-bottom: 13px;

		border-bottom: 1px solid rgba(253, 184, 19, 0.12);

		span {
			color: #fdb813;
			font-size: 9px;
			font-weight: 800;
			letter-spacing: 1.7px;
		}

		p {
			margin: 5px 0 0;
			color: #858791;
			font-size: 11px;
			line-height: 1.5;
		}
	}

	.services-grid {
		width: 100%;
	}

	/* Результаты поиска */

	.search-results {
		display: flex;
		flex-direction: column;
		gap: 30px;
	}

	.search-group {
		display: flex;
		flex-direction: column;
		gap: 14px;

		h3 {
			margin: 0;
			padding-bottom: 10px;

			border-bottom: 1px solid rgba(255, 255, 255, 0.07);

			color: #c5c6cc;
			font-size: 15px;
			font-weight: 650;
		}
	}

	.complexes-group > h3 {
		color: #fdb813;
	}

	/* Загрузка — оверлей всей страницы */

	.slots-loader-overlay {
		position: absolute;
		inset: 0;
		z-index: 100;

		display: flex;
		align-items: center;
		justify-content: center;

		background: rgba(25, 26, 32, 0.58);

		backdrop-filter: blur(7px);
		-webkit-backdrop-filter: blur(7px);

		animation: loader-appearance 0.2s ease-out;
	}

	@keyframes loader-appearance {
		from {
			opacity: 0;
		}

		to {
			opacity: 1;
		}
	}

	/* Адаптивность */

	@media (max-width: 700px) {
		padding: 20px 12px 30px;

		.management-actions {
			width: 100%;
		}

		.management-actions .utility-link {
			flex: 1;
			white-space: normal;
			text-align: center;
		}

		.complexes-panel {
			padding: 13px;
			border-radius: 12px;
		}

		.search-results {
			gap: 24px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		*,
		*::before,
		*::after {
			transition: none !important;
			animation: none !important;
		}
	}
`;