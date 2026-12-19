/* eslint-disable react-refresh/only-export-components */
import {FiArrowUpRight, FiList, FiSearch, FiX } from 'react-icons/fi';
import { Link } from 'react-router';
import styled from 'styled-components';

const SearchSectionContainer = ({ className,searchWork,onSearchChange, clearSearchLabel }) => {
	return (
		<section className={className}>
			<div className="search-field">
				<FiSearch />

				<input
					type="text"
					value={searchWork}
					onChange={onSearchChange}
					placeholder="Поиск работы по названию..."
				/>

				{searchWork && (
					<button type="button" onClick={clearSearchLabel} aria-label="Очистить поиск">
						<FiX />
					</button>
				)}
			</div>

			<Link to="/account/services/all_works" className="utility-link">
				<FiList />
				<span>Все работы</span>
				<FiArrowUpRight className="link-arrow" />
			</Link>
		</section>
	);
};

export const SearchSection = styled(SearchSectionContainer)`
display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 13px;
		margin-bottom: 39px;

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

`;
