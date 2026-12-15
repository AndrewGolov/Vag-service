
/* eslint-disable react-refresh/only-export-components */
import { Link } from 'react-router';
import { useCallback, useState } from 'react';
import {
	FiPlus,
	FiArrowUpRight,
	FiList,
	FiSearch,
	FiX,
	FiClock,
} from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { selectIsLoading } from '../../selector';
import { useFetchData, useDebounce } from '../../hooks';
import { WheelLoader } from '../../components';
import { GroupCard } from './components';
import styled from 'styled-components';

const ServicesPageContainer = ({ className }) => {
	const [groups, setGroups] = useState([]);
	const [searchWork, setSearchWork] = useState('');
	const isLoading = useSelector(selectIsLoading);

	const getGroups = useCallback(({ groups }) => {
		setGroups(groups || []);
	}, []);

	const onSearchChange = ({ target }) => {
		setSearchWork(target.value);
	};

	const requestDebounce = useDebounce(searchWork, 500).trim() || '';

	useFetchData({
		url: requestDebounce
			? `/api/services?search=${encodeURIComponent(requestDebounce)}`
			: '/api/services',
		onSuccess: getGroups,
		errorMessage: 'Ошибка при загрузке списка услуг',
	});

	return (
		<main className={className}>
			<header className="services-header">
				<div className="header-info">
					<span className="eyebrow">VAG FAN SERVICE</span>
					<h1>Услуги сервиса</h1>
					<p>Найдите нужную работу или выберите категорию обслуживания</p>
				</div>
			</header>

			{/* Панель управления */}
			<section className="management-panel">
				<span className="section-eyebrow">УПРАВЛЕНИЕ</span>

				<div className="management-actions">
					<Link to="/account/services/add" className="utility-link">
						<FiPlus />
						<span>Добавить услугу</span>
						<FiArrowUpRight className="link-arrow" />
					</Link>
				</div>
			</section>

			{/* Поиск */}
			<section className="search-section">
				<div className="search-field">
					<FiSearch />

					<input
						type="text"
						value={searchWork}
						onChange={onSearchChange}
						placeholder="Поиск работы по названию..."
					/>

					{searchWork && (
						<button
							type="button"
							onClick={() => setSearchWork('')}
							aria-label="Очистить поиск"
						>
							<FiX />
						</button>
					)}
				</div>

				<Link to="/account/services/all_works" className="utility-link all-works-link">
					<FiList />
					<span>Все работы</span>
					<FiArrowUpRight className="link-arrow" />
				</Link>
			</section>

			{/* Каталог и результаты поиска */}
			<section className="services-section">
				<div className="section-heading">
					<div>
						<span className="section-eyebrow">
							{requestDebounce ? 'РЕЗУЛЬТАТЫ ПОИСКА' : 'КАТАЛОГ'}
						</span>

						<h2>
							{requestDebounce
								? 'Найденные работы'
								: 'Категории обслуживания'}
						</h2>
					</div>
				</div>

				{isLoading ? (
					<WheelLoader />
				) : groups.length === 0 ? (
					<div className="empty-state">
						<span className="empty-icon">
							<FiList />
						</span>

						<h3>
							{requestDebounce
								? 'Работы не найдены'
								: 'Категории пока отсутствуют'}
						</h3>

						<p>
							{requestDebounce
								? 'Попробуйте изменить поисковый запрос'
								: 'Добавьте первую категорию обслуживания'}
						</p>
					</div>
				) : (
					<div className={requestDebounce ? 'works-list' : 'services-grid'}>
						{groups.map((item) =>
							requestDebounce ? (
								<div className="work-result" key={item._id}>
									<div className="work-info">
										<h3>{item.name}</h3>
										<span>Работа сервиса</span>
									</div>

									<div className="work-meta">
										<span className="work-duration">
											<FiClock />
											{item.duration} мин.
										</span>

										<span className="work-price">
											{item.price} ₽
										</span>
									</div>
								</div>
							) : (
								<GroupCard key={item._id} group={item} />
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

	.services-header {
		margin-bottom: 27px;
	}

	.eyebrow,
	.section-eyebrow {
		color: #fdb813;
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 2px;
	}

	.services-header h1 {
		margin: 10px 0 7px;
		font-size: clamp(25px, 3vw, 34px);
		font-weight: 700;
		letter-spacing: -0.8px;
	}

	.services-header p {
		margin: 0;
		color: #92949c;
		font-size: 13px;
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

	/* Поиск */

	.search-section {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 13px;
		margin-bottom: 39px;
	}

	.search-field {
		display: flex;
		align-items: center;
		gap: 13px;
		width: 100%;
		min-height: 58px;
		padding: 0 18px;
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 15px;
		background: rgba(32, 34, 42, 0.78);
		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.035);
		backdrop-filter: blur(16px);
		transition: border-color 0.25s ease, box-shadow 0.25s ease;

		&:focus-within {
			border-color: rgba(253, 184, 19, 0.55);
			box-shadow: 0 0 0 3px rgba(253, 184, 19, 0.07);
		}

		> svg {
			flex-shrink: 0;
			color: #fdb813;
			font-size: 19px;
		}

		input {
			width: 100%;
			height: 100%;
			padding: 16px 0;
			border: none;
			outline: none;
			background: transparent;
			color: #f1f1f2;
			font-size: 14px;

			&::placeholder {
				color: #777a84;
			}
		}

		button {
			display: grid;
			place-items: center;
			width: 30px;
			height: 30px;
			border: none;
			border-radius: 8px;
			background: rgba(255, 255, 255, 0.06);
			color: #92949c;
			cursor: pointer;

			&:hover {
				color: #fdb813;
				background: rgba(253, 184, 19, 0.1);
			}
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

	.work-result {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		min-height: 86px;
		padding: 17px 20px;
		border: 1px solid rgba(255, 255, 255, 0.075);
		border-radius: 14px;
		background:
			linear-gradient(110deg, rgba(253, 184, 19, 0.035), transparent 45%),
			rgba(32, 34, 42, 0.72);
		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.025);
		transition: border-color 0.2s ease, background 0.2s ease;

		&:hover {
			border-color: rgba(253, 184, 19, 0.28);
			background-color: rgba(39, 41, 49, 0.85);
		}
	}

	.work-info {
		min-width: 0;

		h3 {
			margin: 0 0 6px;
			color: #f1f1f2;
			font-size: 14px;
			font-weight: 650;
		}

		span {
			color: #777a84;
			font-size: 11px;
		}
	}

	.work-meta {
		display: flex;
		align-items: center;
		gap: 20px;
		flex-shrink: 0;
	}

	.work-duration {
		display: flex;
		align-items: center;
		gap: 7px;
		color: #a4a6ae;
		font-size: 12px;

		svg {
			color: #fdb813;
			font-size: 15px;
		}
	}

	.work-price {
		color: #fdb813;
		font-size: 15px;
		font-weight: 700;
		white-space: nowrap;
	}

	/* Пустое состояние */

	.empty-state {
		display: flex;
		align-items: center;
		flex-direction: column;
		padding: 55px 20px;
		border: 1px dashed rgba(255, 255, 255, 0.12);
		border-radius: 18px;
		background: rgba(255, 255, 255, 0.02);
		text-align: center;

		h3 {
			margin: 16px 0 7px;
			font-size: 16px;
		}

		p {
			margin: 0;
			color: #858791;
			font-size: 12px;
		}
	}

	.empty-icon {
		display: grid;
		place-items: center;
		width: 52px;
		height: 52px;
		border-radius: 16px;
		background: rgba(253, 184, 19, 0.08);
		color: #fdb813;
		font-size: 24px;
	}

	@media (max-width: 700px) {
		padding: 20px 12px 30px;

		.services-grid {
			grid-template-columns: 1fr;
			gap: 13px;
		}

		.work-result {
			align-items: flex-start;
			flex-direction: column;
			gap: 13px;
		}

		.work-meta {
			width: 100%;
			justify-content: space-between;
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
