/* eslint-disable react-refresh/only-export-components */

import { useDispatch } from 'react-redux';
import { useState } from 'react';
import { request } from '../../utils';
import { setServerError } from '../../actions';
import { ServicesListSection, WheelLoader } from '../../components';
import { useServicesData } from '../../hooks';
import { optionsCategory } from './utils/options-category';
import Select from 'react-select';
import styled from 'styled-components';

const AddComplexContainer = ({ className }) => {
	const [isLoading, setIsLoading] = useState(false);
	const [nameComplex, setNameComplex] = useState('');
	const [selectedCategory, setSelectedCategory] = useState(null);
	const [selectedWorksId, setSelectedWorksId] = useState([]);
	const { works } = useServicesData();
	const dispatch = useDispatch();

	const onToggleWork = (id) => {
		const isSelected = selectedWorksId.includes(id);

		isSelected
			? setSelectedWorksId((prev) =>
					prev.filter((selectedId) => selectedId !== id),
				)
			: setSelectedWorksId((prev) => [...prev, id]);
	};

	const onSubmitForm = () => {
		if (!nameComplex.trim() || !selectedCategory || selectedWorksId.length === 0) return;

		setIsLoading(true);

		const complexData = {
			name: nameComplex.trim(),
			serviceList: selectedWorksId,
			category: selectedCategory.value,
		};

		request('/api/services/add_complex', 'POST', complexData)
			.then(({error, complexData}) => {
				if(error) {
					console.log(error)
					throw new Error(error)
				}
				console.log(complexData)
				setNameComplex('')
				setSelectedCategory(null)
				setSelectedWorksId([])

			})
			.catch((e) => {
				console.log(e);
				dispatch(
					setServerError(
						'Ошибка сервера. Не удалось добавить новый комплекс...',
					),
				);
			})
			.finally(() => setIsLoading(false));
	};

	return (
		<div className={className}>
			<div className="form-header">
				<span className="eyebrow">VAG FAN SERVICE</span>
				<h2>Добавление комплекса услуг</h2>
				<p>Добавьте необходимые работы</p>
			</div>

			<div className="form-fields">
				<div className="field">
					<label htmlFor="complex-name">Название комплекса</label>

					<input
						type="text"
						id="complex-name"
						value={nameComplex}
						onChange={({ target }) => setNameComplex(target.value)}
						placeholder="Введите название комплекса услуг..."
					/>
				</div>

				<div className="field">
					<label htmlFor="complex-select">Категория комплекса</label>

					<Select
						inputId="complex-select"
						classNamePrefix="category-select"
						options={optionsCategory}
						value={selectedCategory}
						onChange={setSelectedCategory}
						placeholder="Выберите категорию комплекса..."
						noOptionsMessage={() => 'Пока нет доступных категорий'}
					/>
				</div>
			</div>

			<button
				type="button"
				onClick={onSubmitForm}
				className="submit-button"
				disabled={isLoading}
			>
				<span>Добавить комплекс</span>
				<span className="button-arrow">→</span>
			</button>

			<ServicesListSection
				worksData={works}
				onToggle={onToggleWork}
				selectedIds={selectedWorksId}
			/>

			{isLoading && (
				<div className="slots-loader-overlay">
					<WheelLoader text="Добавляем новый комплекс услуг..." />
				</div>
			)}
		</div>
	);
};

export const AddComplex = styled(AddComplexContainer)`
	position: relative;
	width: 100%;
	max-width: 620px;
	padding: 30px;
	margin: 20px auto;

	background: linear-gradient(
		145deg,
		rgba(255, 255, 255, 0.075),
		rgba(255, 255, 255, 0.025)
	);

	border: 1px solid rgba(255, 255, 255, 0.11);
	border-radius: 20px;

	box-shadow: 0 20px 55px rgba(0, 0, 0, 0.28);

	backdrop-filter: blur(20px);
	-webkit-backdrop-filter: blur(20px);

	.form-header {
		margin-bottom: 30px;

		.eyebrow {
			color: #fdb813;
			font-size: 10px;
			font-weight: 800;
			letter-spacing: 3px;
		}

		h2 {
			margin: 12px 0 7px;
			color: #f0f0f2;
			font-size: 23px;
			font-weight: 700;
			letter-spacing: -0.5px;
		}

		p {
			margin: 0;
			color: #858791;
			font-size: 13px;
			line-height: 1.5;
		}
	}

	/* Поля формы */
	.form-fields {
		display: flex;
		flex-direction: column;
		gap: 18px;
		margin-bottom: 20px;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 9px;

		label {
			color: #c5c6cc;
			font-size: 12px;
			font-weight: 600;
		}

		/* Обычный input */
		input {
			width: 100%;
			height: 47px;
			padding: 0 14px;

			background: rgba(15, 16, 21, 0.65);
			border: 1px solid rgba(255, 255, 255, 0.1);
			border-radius: 9px;
			outline: none;

			color: #f0f0f2;
			font-size: 13px;

			transition:
				border-color 0.25s ease,
				background 0.25s ease,
				box-shadow 0.25s ease;

			&::placeholder {
				color: #626570;
			}

			&:hover {
				border-color: rgba(255, 255, 255, 0.2);
			}

			&:focus {
				background: rgba(253, 184, 19, 0.035);
				border-color: rgba(253, 184, 19, 0.65);
				box-shadow: 0 0 0 3px rgba(253, 184, 19, 0.07);
			}
		}

		/* React Select */
		.category-select__control {
			min-height: 47px;
			background: rgba(15, 16, 21, 0.65);
			border: 1px solid rgba(255, 255, 255, 0.1);
			border-radius: 9px;
			box-shadow: none;
			cursor: pointer;

			transition:
				border-color 0.25s ease,
				background 0.25s ease,
				box-shadow 0.25s ease;

			&:hover {
				border-color: rgba(255, 255, 255, 0.2);
			}

			&--is-focused {
				background: rgba(253, 184, 19, 0.035);
				border-color: rgba(253, 184, 19, 0.65);
				box-shadow: 0 0 0 3px rgba(253, 184, 19, 0.07);
			}
		}

		.category-select__value-container {
			padding: 0 14px;
		}

		.category-select__placeholder {
			color: #626570;
			font-size: 13px;
		}

		.category-select__single-value {
			color: #f0f0f2;
			font-size: 13px;
		}

		.category-select__input-container {
			color: #f0f0f2;
			font-size: 13px;
		}

		.category-select__indicator-separator {
			display: none;
		}

		.category-select__dropdown-indicator {
			padding: 0 12px;
			color: #858791;
			transition:
				color 0.2s ease,
				transform 0.2s ease;

			&:hover {
				color: #fdb813;
			}
		}

		.category-select__control--menu-is-open
			.category-select__dropdown-indicator {
			color: #fdb813;
			transform: rotate(180deg);
		}

		.category-select__menu {
			z-index: 30;
			margin-top: 7px;
			overflow: hidden;

			background: #24262e;
			border: 1px solid rgba(255, 255, 255, 0.11);
			border-radius: 10px;

			box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
			animation: menu-appearance 0.18s ease-out;
		}

		.category-select__menu-list {
			padding: 5px;
		}

		.category-select__option {
			padding: 11px 12px;
			border-radius: 7px;
			color: #c5c6cc;
			font-size: 13px;
			cursor: pointer;

			transition:
				background 0.2s ease,
				color 0.2s ease;

			&--is-focused {
				background: rgba(253, 184, 19, 0.1);
				color: #fdb813;
			}

			&--is-selected {
				background: rgba(253, 184, 19, 0.18);
				color: #fdb813;
			}
		}

		.category-select__no-options-message {
			padding: 12px;
			color: #858791;
			font-size: 12px;
		}
	}

	/* Кнопка добавления */
	.submit-button {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 15px;

		width: 100%;
		height: 49px;
		margin: 5px 0 25px;
		padding: 0 17px;

		background: linear-gradient(135deg, #fdb813, #e99b00);
		border: none;
		border-radius: 9px;

		color: #191a20;
		font-size: 13px;
		font-weight: 750;

		cursor: pointer;

		box-shadow: 0 5px 18px rgba(253, 184, 19, 0.12);

		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease,
			filter 0.2s ease;

		&:hover:not(:disabled) {
			transform: translateY(-2px);
			box-shadow: 0 8px 24px rgba(253, 184, 19, 0.2);
			filter: brightness(1.05);
		}

		&:active:not(:disabled) {
			transform: scale(0.985);
		}

		&:disabled {
			opacity: 0.6;
			cursor: wait;
		}

		&:focus-visible {
			outline: 2px solid #fdb813;
			outline-offset: 4px;
		}

		.button-arrow {
			font-size: 20px;
			line-height: 1;
			transition: transform 0.2s ease;
		}

		&:hover:not(:disabled) .button-arrow {
			transform: translateX(4px);
		}
	}

	/* Загрузка */
	.slots-loader-overlay {
		position: absolute;
		inset: 0;
		z-index: 40;

		display: flex;
		align-items: center;
		justify-content: center;

		border-radius: inherit;
		background: rgba(25, 26, 32, 0.48);

		backdrop-filter: blur(7px);
		-webkit-backdrop-filter: blur(7px);

		animation: loader-appearance 0.2s ease-out;
	}

	@keyframes menu-appearance {
		from {
			opacity: 0;
			transform: translateY(-5px);
		}

		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes loader-appearance {
		from {
			opacity: 0;
		}

		to {
			opacity: 1;
		}
	}

	@media (max-width: 600px) {
		padding: 24px 18px;
		border-radius: 16px;

		.form-header {
			margin-bottom: 24px;

			h2 {
				font-size: 20px;
			}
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