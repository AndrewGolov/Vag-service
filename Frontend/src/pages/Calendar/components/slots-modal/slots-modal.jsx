/* eslint-disable react-refresh/only-export-components */
import { useEffect, useCallback } from 'react';
import { Link } from 'react-router';
import { FiList } from 'react-icons/fi';
import styled from 'styled-components';

const SlotsModalContainer = ({ className, isOpen, onCancel, slotsData,selectedDate }) => {
	const handleEscape = useCallback(
		({ key }) => {
			if (key === 'Escape') {
				onCancel?.();
			}
		},
		[onCancel],
	);

	useEffect(() => {
		if (!isOpen) return;

		document.addEventListener('keydown', handleEscape);

		return () => {
			document.removeEventListener('keydown', handleEscape);
		};
	}, [isOpen, handleEscape]);

	if (!isOpen) return null;

	return (
		<div className={className}>
			<div
				className="modal-overlay"
				onClick={(event) => {
					if (event.target === event.currentTarget) {
						onCancel?.();
					}
				}}
			>
				<section
					className="modal-box"
					role="dialog"
					aria-modal="true"
					aria-labelledby="modal-title"
				>
					<div className="modal-icon">
						<FiList />
					</div>

					{!slotsData || slotsData.length === 0 ? (
						<div className="empty-slots">
							<h2 id="modal-title">Свободных мест нет</h2>
							<p>
								На данный момент свободных подъемников нет.
								Попробуйте позже или выберите другой день.
							</p>
						</div>
					) : (
						<div className="modal-content">
							<h2 id="modal-title">Выберите время записи</h2>
							<p>Доступное время для обслуживания автомобиля</p>

							<div className="slots-container">
								<ul className="slots-list">
									{slotsData.map(({ startTime, endTime }) => (
										<li key={`${startTime}-${endTime}`}>
											<Link
												to={`/account/appointment_form?date=${selectedDate}&startTime=${startTime}&endTime=${endTime}`}
												className="slot-button"
											>
												<span className="slot-time">
													{startTime}
												</span>
												<span className="slot-divider" />
												<span className="slot-time">
													{endTime}
												</span>
											</Link>
										</li>
									))}
								</ul>
							</div>
						</div>
					)}

					<div className="modal-buttons">
						<button
							type="button"
							className="cancel-button"
							onClick={onCancel}
						>
							Отмена
						</button>
					</div>
				</section>
			</div>
		</div>
	);
};

export const SlotsModal = styled(SlotsModalContainer)`
	position: fixed;
	inset: 0;
	z-index: 999;

	.modal-overlay {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20px;
		background: rgba(7, 8, 12, 0.72);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		animation: overlay-appear 0.3s ease both;
	}

	.modal-box {
		position: relative;
		display: flex;
		align-items: center;
		flex-direction: column;
		width: 100%;
		max-width: 430px;
		max-height: min(680px, 90vh);
		padding: 30px 28px 26px;
		overflow: hidden;

		border: 1px solid rgba(253, 184, 19, 0.24);
		border-radius: 20px;

		background:
			linear-gradient(145deg, rgba(255, 255, 255, 0.075), transparent 55%),
			rgba(29, 30, 37, 0.97);

		box-shadow:
			0 24px 70px rgba(0, 0, 0, 0.55),
			0 0 35px rgba(253, 184, 19, 0.06),
			inset 0 1px 0 rgba(255, 255, 255, 0.09);

		backdrop-filter: blur(24px);
		-webkit-backdrop-filter: blur(24px);
		text-align: center;
		animation: modal-appear 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
	}

	.modal-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: 58px;
		height: 58px;
		margin-bottom: 20px;

		border: 1px solid rgba(253, 184, 19, 0.3);
		border-radius: 17px;
		background: rgba(253, 184, 19, 0.09);
		color: #fdb813;
		box-shadow: 0 0 25px rgba(253, 184, 19, 0.08);

		svg {
			width: 29px;
			height: 29px;
			stroke-width: 1.7;
		}
	}

	.modal-content,
	.empty-slots {
		width: 100%;
		min-height: 0;

		h2 {
			margin: 0 0 10px;
			color: #f1f1f2;
			font-size: 19px;
			font-weight: 700;
		}

		p {
			margin: 0;
			color: #a5a6ae;
			font-size: 13px;
			line-height: 1.6;
		}
	}

	.slots-container {
		max-height: 340px;
		margin-top: 24px;
		padding: 2px 5px 2px 2px;
		overflow-y: auto;

		scrollbar-width: thin;
		scrollbar-color: rgba(253, 184, 19, 0.4) rgba(255, 255, 255, 0.04);

		&::-webkit-scrollbar {
			width: 5px;
		}

		&::-webkit-scrollbar-track {
			border-radius: 10px;
			background: rgba(255, 255, 255, 0.04);
		}

		&::-webkit-scrollbar-thumb {
			border-radius: 10px;
			background: rgba(253, 184, 19, 0.4);
		}
	}

	.slots-list {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.slot-button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 9px;
		width: 100%;
		min-height: 52px;
		padding: 10px 8px;

		border: 1px solid rgba(253, 184, 19, 0.2);
		border-radius: 11px;

		background:
			linear-gradient(145deg, rgba(255, 255, 255, 0.045), transparent),
			rgba(253, 184, 19, 0.045);

		color: #e8e8eb;
		cursor: pointer;

		transition:
			background 0.2s ease,
			border-color 0.2s ease,
			box-shadow 0.2s ease,
			transform 0.2s ease;

		&:hover {
			transform: translateY(-2px);
			border-color: rgba(253, 184, 19, 0.75);
			background: rgba(253, 184, 19, 0.13);
			box-shadow:
				0 5px 18px rgba(253, 184, 19, 0.09),
				inset 0 1px 0 rgba(255, 255, 255, 0.07);

			.slot-time {
				color: #fdb813;
			}

			.slot-divider {
				background: rgba(253, 184, 19, 0.5);
			}
		}

		&:active {
			transform: scale(0.97);
		}

		&:focus-visible {
			outline: 2px solid #fdb813;
			outline-offset: 3px;
		}
	}

	.slot-time {
		color: #e6e6e9;
		font-size: 14px;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
		transition: color 0.2s ease;
	}

	.slot-divider {
		width: 13px;
		height: 1px;
		background: rgba(255, 255, 255, 0.25);
		transition: background 0.2s ease;
	}

	.modal-buttons {
		display: flex;
		width: 100%;
		margin-top: 24px;

		button {
			width: 100%;
			min-height: 44px;
			border-radius: 9px;
			font-size: 12px;
			font-weight: 700;
			letter-spacing: 0.5px;
			cursor: pointer;

			transition:
				transform 0.25s ease,
				background 0.25s ease,
				border-color 0.25s ease;

			&:focus-visible {
				outline: 2px solid #fdb813;
				outline-offset: 4px;
			}

			&:active {
				transform: scale(0.98);
			}
		}
	}

	.cancel-button {
		border: 1px solid rgba(255, 255, 255, 0.1);
		background: rgba(255, 255, 255, 0.045);
		color: #b8b9c1;

		&:hover {
			transform: translateY(-2px);
			border-color: rgba(255, 255, 255, 0.2);
			background: rgba(255, 255, 255, 0.09);
			color: #f1f1f2;
		}
	}

	@keyframes overlay-appear {
		from {
			opacity: 0;
		}

		to {
			opacity: 1;
		}
	}

	@keyframes modal-appear {
		from {
			opacity: 0;
			transform: translateY(18px) scale(0.94);
		}

		to {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
	}

	@media (max-width: 480px) {
		.modal-box {
			max-width: 360px;
			padding: 26px 20px 22px;
		}

		.slots-list {
			gap: 8px;
		}

		.slot-button {
			min-height: 48px;
			gap: 6px;
		}

		.slot-time {
			font-size: 13px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.modal-overlay,
		.modal-box {
			animation: none;
		}

		.slot-button,
		.modal-buttons button {
			transition: none;
		}
	}
`;
