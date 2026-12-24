/* eslint-disable react-refresh/only-export-components */
import { useSelector } from 'react-redux';
import { selectIsLoading } from '../../selector';
import { useServicesData } from '../../hooks';
import { WheelLoader, ServicesListSection, FooterServicesList } from '../../components';
import { useDispatch } from 'react-redux';
import { deleteService, addService } from '../../actions';
import { calculationTotalPriceTime } from '../../utils';
import { FiList } from 'react-icons/fi';
import { WorksListPageHeader } from './components';
import styled from 'styled-components';

const WorksListPageContainer = ({ className }) => {
	const { works, addedServicesData } = useServicesData();

	const dispatch = useDispatch();
	const isLoading = useSelector(selectIsLoading);
	const selectedIds = addedServicesData.map((service) => service.id);

	const { totalCost, totalDuration } = calculationTotalPriceTime(addedServicesData);

	const onToggleService = (id) => {
		const isSelected = selectedIds.includes(id);
		isSelected ? dispatch(deleteService(id)) : dispatch(addService(id));
	};

	if (isLoading) return <WheelLoader />;

	return (
		<main className={className}>
			<WorksListPageHeader />

			<div className="list-heading">
				<h2>Доступные работы</h2>
				<span>
					Всего работ: <strong>{works.length}</strong>
				</span>
			</div>

			<section className="works-section">
				<ServicesListSection worksData={works} onToggle={onToggleService} selectedIds={selectedIds}>
					<span className="empty-icon">
						<FiList />
					</span>

					<h3>Работы пока отсутствуют</h3>
					<p>Список услуг пока не заполнен.</p>
				</ServicesListSection>
				<FooterServicesList selectedWorks={selectedIds} totalCost={totalCost} totalDuration={totalDuration} />
			</section>
		</main>
	);
};

export const WorksListPage = styled(WorksListPageContainer)`
	padding: 30px 24px 40px;
	color: #f1f1f2;

	.works-section {
		width: 100%;
	}

	.list-heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 15px;
		margin-bottom: 17px;

		h2 {
			margin: 0;
			color: #f1f1f2;
			font-size: 17px;
			font-weight: 650;
		}

		span {
			color: #92949c;
			font-size: 12px;
		}

		strong {
			color: #fdb813;
			font-weight: 700;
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
	}

	@media (prefers-reduced-motion: reduce) {
		*,
		*::before,
		*::after {
			transition: none !important;
		}
	}
`;
