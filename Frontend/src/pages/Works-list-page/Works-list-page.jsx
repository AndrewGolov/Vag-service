/* eslint-disable react-refresh/only-export-components */
import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router';
import { FiList, FiArrowRight } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { selectIsLoading } from '../../selector';
import { useFetchData } from '../../hooks';
import { WheelLoader } from '../../components';
import styled from 'styled-components';

const WorksListPageContainer = ({ className }) => {
	const [works, setWorks] = useState([]);
	const [selectedWorkId, setSelectedWorkId] = useState([]);

	const navigate = useNavigate();
	const isLoading = useSelector(selectIsLoading);

	const getWorks = useCallback(({ works }) => {
		setWorks(works || []);
	}, []);

	useFetchData({
		url: '/api/services/all_works',
		onSuccess: getWorks,
		errorMessage: 'Ошибка при загрузке списка работ',
	});

	const handleWorkSelect = (workId) => {
		setSelectedWorkId((prev) => (prev.includes(workId) ? prev.filter((id) => id !== workId) : [...prev, workId]));
	};

	const handleAddWorks = () => {
		const selectedWorks = works.filter((work) => selectedWorkId.includes(work._id));

		navigate('/account/appointment', {
			state: { selectedWorks },
		});
	};

	if (isLoading) return <WheelLoader />;

	return (
		<main className={className}>
			<header className="services-header">
				<div>
					<h1>Список выполняемых работ</h1>
					<p>Выберите необходимые работы для записи в автосервис.</p>
				</div>
			</header>

			<section className="works-section">
				<div className="list-heading">
					<h2>Доступные работы</h2>
					<span>
						Выбрано: <strong>{selectedWorkId.length}</strong>
					</span>
				</div>

				{works.length === 0 ? (
					<div className="empty-state">
						<span className="empty-icon">
							<FiList />
						</span>
						<h3>Работы пока отсутствуют</h3>
						<p>Список услуг пока не заполнен.</p>
					</div>
				) : (
					<div className="works-list">
						{works.map((work) => {
							const isSelected = selectedWorkId.includes(work._id);

							return (
								<label className={`work-item ${isSelected ? 'selected' : ''}`} key={work._id}>
									<input
										type="checkbox"
										checked={isSelected}
										onChange={() => handleWorkSelect(work._id)}
									/>

									<span className="custom-checkbox" />

									<div className="work-info">
										<span className="card-label">РАБОТА</span>
										<h3>{work.name}</h3>
									</div>

									<div className="work-details">
										<span>{work.duration} мин.</span>
										<strong>{work.price} ₽</strong>
									</div>
								</label>
							);
						})}
					</div>
				)}
			</section>

			<footer className="selection-footer">
				<div className="selection-info">
					<span className="selection-count">{selectedWorkId.length}</span>
					<div>
						<strong>Выбрано работ</strong>
						<small>Отметьте необходимые позиции в списке</small>
					</div>
				</div>

				<button
					type="button"
					className="add-works-button"
					disabled={selectedWorkId.length === 0}
					onClick={handleAddWorks}
				>
					Добавить в список работ
					<FiArrowRight />
				</button>
			</footer>
		</main>
	);
};

export const WorksListPage = styled(WorksListPageContainer)`
	padding: 30px 24px 40px;
	color: #f1f1f2;

	.services-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		margin-bottom: 35px;
	}

	.eyebrow {
		color: #fdb813;
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 2.5px;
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

	.works-counter {
		display: flex;
		align-items: center;
		gap: 9px;
		padding: 10px 15px;
		border: 1px solid rgba(255, 255, 255, 0.09);
		border-radius: 12px;
		background: rgba(255, 255, 255, 0.035);
		color: #92949c;

		svg {
			color: #fdb813;
			font-size: 17px;
		}

		span {
			color: #fdb813;
			font-size: 22px;
			font-weight: 700;
		}

		small {
			font-size: 11px;
		}
	}

	.works-section {
		max-width: 100%;
	}

	.list-heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 15px;
		margin-bottom: 15px;

		h2 {
			margin: 0;
			font-size: 17px;
			font-weight: 650;
		}

		span {
			color: #92949c;
			font-size: 12px;
		}

		strong {
			color: #fdb813;
		}
	}

	.works-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.work-item {
		position: relative;
		display: flex;
		align-items: center;
		gap: 17px;
		min-width: 0;
		padding: 17px 20px;
		border: 1px solid rgba(255, 255, 255, 0.09);
		border-radius: 14px;
		background: linear-gradient(110deg, rgba(255, 255, 255, 0.045), transparent 70%), rgba(25, 27, 34, 0.78);
		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.035);
		cursor: pointer;
		transition:
			border-color 0.2s ease,
			background 0.2s ease;

		&:hover {
			border-color: rgba(253, 184, 19, 0.35);
			background-color: rgba(35, 37, 44, 0.9);
		}

		&.selected {
			border-color: rgba(253, 184, 19, 0.55);
			background: linear-gradient(110deg, rgba(253, 184, 19, 0.09), transparent 75%), rgba(31, 32, 37, 0.9);
		}

		input {
			position: absolute;
			width: 1px;
			height: 1px;
			opacity: 0;
		}

		input:focus-visible + .custom-checkbox {
			outline: 2px solid #fdb813;
			outline-offset: 4px;
		}
	}

	.custom-checkbox {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 23px;
		height: 23px;
		border: 1px solid rgba(255, 255, 255, 0.25);
		border-radius: 7px;
		background: rgba(255, 255, 255, 0.035);
		transition: all 0.2s ease;

		&::after {
			content: '';
			width: 6px;
			height: 11px;
			border: solid #191a20;
			border-width: 0 2px 2px 0;
			transform: rotate(45deg) scale(0);
			transition: transform 0.15s ease;
		}
	}

	.work-item input:checked + .custom-checkbox {
		border-color: #fdb813;
		background: #fdb813;
		box-shadow: 0 0 14px rgba(253, 184, 19, 0.2);

		&::after {
			transform: rotate(45deg) scale(1);
		}
	}

	.work-info {
		flex: 1;
		min-width: 0;

		h3 {
			margin: 5px 0 0;
			color: #f1f1f2;
			font-size: 14px;
			font-weight: 600;
			line-height: 1.4;
		}
	}

	.card-label {
		color: #858791;
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 1.3px;
	}

	.work-details {
		display: flex;
		align-items: flex-end;
		flex-direction: column;
		gap: 5px;
		flex-shrink: 0;

		span {
			color: #92949c;
			font-size: 11px;
		}

		strong {
			color: #fdb813;
			font-size: 14px;
			font-weight: 700;
		}
	}

	.selection-footer {
		position: sticky;
		bottom: 15px;
		z-index: 5;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		margin-top: 25px;
		padding: 17px 20px;
		border: 1px solid rgba(255, 255, 255, 0.11);
		border-radius: 16px;
		background: rgba(29, 31, 38, 0.92);
		box-shadow: 0 10px 35px rgba(0, 0, 0, 0.3);
		backdrop-filter: blur(18px);
		-webkit-backdrop-filter: blur(18px);
	}

	.selection-info {
		display: flex;
		align-items: center;
		gap: 12px;
		min-width: 0;

		strong,
		small {
			display: block;
		}

		strong {
			color: #f1f1f2;
			font-size: 12px;
		}

		small {
			margin-top: 4px;
			color: #858791;
			font-size: 10px;
		}
	}

	.selection-count {
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 38px;
		height: 38px;
		border: 1px solid rgba(253, 184, 19, 0.3);
		border-radius: 11px;
		background: rgba(253, 184, 19, 0.09);
		color: #fdb813;
		font-size: 17px;
		font-weight: 700;
	}

	.add-works-button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 12px;
		min-height: 44px;
		padding: 0 20px;
		border: 1px solid #fdb813;
		border-radius: 10px;
		background: #fdb813;
		color: #191a20;
		font-size: 12px;
		font-weight: 750;
		cursor: pointer;
		transition: all 0.2s ease;

		&:not(:disabled):hover {
			background: #ffca43;
			box-shadow: 0 0 20px rgba(253, 184, 19, 0.2);
			transform: translateY(-2px);
		}

		&:disabled {
			border-color: rgba(255, 255, 255, 0.08);
			background: rgba(255, 255, 255, 0.06);
			color: #666873;
			cursor: not-allowed;
		}

		svg {
			font-size: 16px;
		}
	}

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

	@media (max-width: 600px) {
		padding: 20px 12px 30px;

		.services-header {
			align-items: flex-start;
		}

		.work-item {
			gap: 12px;
			padding: 15px 12px;
		}

		.work-info h3 {
			font-size: 12px;
		}

		.work-details strong {
			font-size: 12px;
		}

		.selection-footer {
			align-items: stretch;
			flex-direction: column;
			gap: 15px;
			padding: 15px;
		}

		.add-works-button {
			width: 100%;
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
