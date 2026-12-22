/* eslint-disable react-refresh/only-export-components */

import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { request } from '../../utils';
import { setServerError } from '../../actions';
import { WheelLoader } from '../../components';
import { useState } from 'react';
import styled from 'styled-components';

const AddComplexContainer = ({ className }) => {
	const [isLoading, setIsLoading] = useState(false)
	
	const dispatch = useDispatch()

	const onSubmitForm = ({ name, price, duration }) => {
		setIsLoading(true)
		const workData = {
			name: name.trim(),
			price,
			duration,
		};

		request('/api/services/add', 'POST', workData)
			.then()
			.catch((e) => {
				console.log(e)
				dispatch(setServerError('Ошибка сервера. Не удалось добавить работу...'))})
			.finally(() => setIsLoading(false));
	};

	return (
		<div className={className}>
			<div className="form-header">
				<span className="eyebrow">VAG FAN SERVICE</span>
				<h2>Добавление комплекса услуг</h2>
				<p>Добавьте необходимые работы</p>
			</div>

			
			<button type="submit" className="submit-button" disabled={isLoading}>
				<span>Добавить комплекс</span>
				<span className="button-arrow">→</span>
			</button>
			{isLoading && (
				<div className="slots-loader-overlay">
					<WheelLoader text="Добавляем новый комплекс услуг..." />
				</div>
			)}
		</div>
	);
};

export const AddComplex = styled(AddComplexContainer)`
	width: 100%;
	max-width: 620px;
	padding: 30px;
	margin: 20px auto;

	background: linear-gradient(145deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.025));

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

	.form-fields {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.field {
		display: flex;
		flex-direction: column;

		label {
			margin-bottom: 9px;
			color: #c5c6cc;
			font-size: 12px;
			font-weight: 600;
		}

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

		input[type='number'] {
			-moz-appearance: textfield;

			&::-webkit-inner-spin-button,
			&::-webkit-outer-spin-button {
				margin: 0;
				-webkit-appearance: none;
			}
		}

		.input-wrapper {
			position: relative;

			input {
				padding-right: 55px;
			}
		}

		.input-unit {
			position: absolute;
			top: 50%;
			right: 14px;
			transform: translateY(-50%);

			color: #858791;
			font-size: 12px;
			pointer-events: none;
		}

		.field-error {
			min-height: 16px;
			margin: 5px 0 0;

			color: #ed555b;
			font-size: 11px;
			line-height: 1.4;
		}

		&.invalid input {
			border-color: rgba(237, 28, 36, 0.7);
		}
	}

	.submit-button {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 15px;

		width: 100%;
		height: 49px;
		margin-top: 15px;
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

		&:hover {
			transform: translateY(-2px);
			box-shadow: 0 8px 24px rgba(253, 184, 19, 0.2);
			filter: brightness(1.05);
		}

		&:active {
			transform: scale(0.985);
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

		&:hover .button-arrow {
			transform: translateX(4px);
		}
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
		}
	}
`;
