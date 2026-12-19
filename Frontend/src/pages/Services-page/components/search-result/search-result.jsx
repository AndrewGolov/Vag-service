/* eslint-disable react-refresh/only-export-components */
import { FiClock } from 'react-icons/fi';
import styled from 'styled-components';

const SearchResultContainer = ({ className, item }) => {
	return (
		<div className={className}>
			<div className="work-info">
				<h3>{item.name}</h3>
				<span>Работа сервиса</span>
			</div>

			<div className="work-meta">
				<span className="work-duration">
					<FiClock />
					{item.duration} мин.
				</span>

				<span className="work-price">{item.price} ₽</span>
			</div>
		</div>
	);
};
export const SearchResult = styled(SearchResultContainer)`
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 20px;
	min-height: 86px;
	padding: 17px 20px;
	border: 1px solid rgba(255, 255, 255, 0.075);
	border-radius: 14px;
	background: linear-gradient(110deg, rgba(253, 184, 19, 0.035), transparent 45%), rgba(32, 34, 42, 0.72);
	box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.025);
	transition:
		border-color 0.2s ease,
		background 0.2s ease;

	&:hover {
		border-color: rgba(253, 184, 19, 0.28);
		background-color: rgba(39, 41, 49, 0.85);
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

	@media (max-width: 700px) {
		padding: 17px 12px;

		& {
			align-items: flex-start;
			flex-direction: column;
			gap: 13px;
		}

		.work-meta {
			width: 100%;
			justify-content: space-between;
		}
	}
`;
