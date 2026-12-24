/* eslint-disable react-refresh/only-export-components */
import { FiList } from 'react-icons/fi';
import styled from 'styled-components';

const EmptyGroupsContainer = ({ className, requestDebounce }) => {
	return (
		<div className={className}>
			<span className="empty-icon">
				<FiList />
			</span>

			<h3>{requestDebounce ? 'Работы или комплексы работ не найдены' : 'Категории пока отсутствуют'}</h3>

			<p>{requestDebounce ? 'Попробуйте изменить поисковый запрос' : 'Добавьте первую категорию обслуживания'}</p>
		</div>
	);
};

export const EmptyGroups = styled(EmptyGroupsContainer)`
	display: flex;
	align-items: center;
	flex-direction: column;
	padding: 55px 20px;
	border: 1px dashed rgba(255, 255, 255, 0.12);
	border-radius: 18px;
	background: rgba(255, 255, 255, 0.02);
	text-align: center;

	& h3 {
		margin: 16px 0 7px;
		font-size: 16px;
	}

	& p {
		margin: 0;
		color: #858791;
		font-size: 12px;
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
`;
