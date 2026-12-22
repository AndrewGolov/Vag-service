/* eslint-disable react-refresh/only-export-components */
import { Link } from 'react-router';
import { useCallback, useState } from 'react';
import { FiPlus, FiArrowUpRight } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { selectIsLoading } from '../../selector';
import { useFetchData, useDebounce } from '../../hooks';
import { WheelLoader } from '../../components';

import { GroupCard, ServicesHeader, SearchSection, EmptyGroups, SearchResult } from './components';
import styled from 'styled-components';

const ServicesPageContainer = ({ className }) => {
	const [complex, setComplex] = useState([]);
	const [searchWork, setSearchWork] = useState('');
	const isLoading = useSelector(selectIsLoading);

	const getComplexes = useCallback(({ complex }) => {
		setComplex(complex || []);
	}, []);

	

	const onSearchChange = ({ target }) => {
		setSearchWork(target.value);
	};
	const onClearSearchLabel = () => setSearchWork('');
	const requestDebounce = useDebounce(searchWork, 500).trim() || '';

	useFetchData({
		url: requestDebounce ? `/api/services?search=${encodeURIComponent(requestDebounce)}` : '/api/services',
		onSuccess: getComplexes,
		errorMessage: 'Ошибка при загрузке списка услуг',
	});

	return (
		<main className={className}>
			<ServicesHeader />

			{/* Панель управления */}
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

			<SearchSection
				clearSearchLabel={onClearSearchLabel}
				onSearchChange={onSearchChange}
				searchWork={searchWork}
				
			/>

			<section className="services-section">
				<div className="section-heading">
					<div>
						<span className="section-eyebrow">{requestDebounce ? 'РЕЗУЛЬТАТЫ ПОИСКА' : 'КАТАЛОГ'}</span>

						<h2>{requestDebounce ? 'Найденные работы' : 'Комплексы работ'}</h2>
					</div>
				</div>

				{isLoading ? (
					<div className="slots-loader-overlay">
						<WheelLoader text="Выполняется поиск..." />
					</div>
				) : complex.length === 0 ? (
					<EmptyGroups requestDebounce={requestDebounce} />
				) : (
					<div className={requestDebounce ? 'works-list' : 'services-grid'}>
						{complex.map((group) =>
							requestDebounce ? (
								<SearchResult item={group} key={group._id} />
							) : (
								<GroupCard key={group._id} group={group} />
							),
						)}
					</div>
				)}
			</section>
		</main>
	);
};

export const ServicesPage = styled(ServicesPageContainer)`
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
		gap: 18px;
		margin-bottom: 15px;
	}

	.management-actions {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.utility-link {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		padding: 9px 13px;
		border: 1px solid rgba(253, 184, 19, 0.2);
		border-radius: 10px;
		background: rgba(253, 184, 19, 0.045);
		color: #c9cbd1;
		font-size: 12px;
		font-weight: 600;
		text-decoration: none;
		transition: all 0.2s ease;

		svg:first-child {
			color: #fdb813;
			font-size: 15px;
		}

		.link-arrow {
			color: #858791;
			transition: transform 0.2s ease;
		}

		&:hover {
			border-color: rgba(253, 184, 19, 0.5);
			background: rgba(253, 184, 19, 0.09);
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

	/* Каталог */

	.services-section {
		width: 100%;
	}

	.section-heading {
		margin-bottom: 19px;

		h2 {
			margin: 7px 0 0;
			color: #f1f1f2;
			font-size: 19px;
			font-weight: 650;
		}
	}

	.services-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
		gap: 18px;
	}

	/* Результаты поиска */

	.works-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.slots-loader-overlay {
		position: absolute;
		inset: 0;
		z-index: 20;

		display: flex;
		align-items: center;
		justify-content: center;

		border-radius: inherit;

		background: rgba(25, 26, 32, 0.48);

		backdrop-filter: blur(7px);
		-webkit-backdrop-filter: blur(7px);

		animation: loader-appearance 0.2s ease-out;
	}

	@media (max-width: 700px) {
		padding: 20px 12px 30px;

		.services-grid {
			grid-template-columns: 1fr;
			gap: 13px;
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
