/* eslint-disable react-refresh/only-export-components */
import { Link } from 'react-router';
import { FiArrowUpRight, FiList } from 'react-icons/fi';
import { SearchSection } from '../search-section/search-section';
import styled from 'styled-components';

const ActionToolbarContainer = ({ className, onClearSearchLabel, onSearchChange, searchService }) => {
	return (
		<div className={className}>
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
	);
};

export const ActionToolbar = styled(ActionToolbarContainer)`

		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 10px;

		width: 100%;
		margin-bottom: 30px;

        .search-wrapper {
		width: 100%;
		min-width: 0;
	}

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
        .all-works-link {
		align-self: flex-start;
	}
	
`;
