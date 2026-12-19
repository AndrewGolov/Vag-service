/* eslint-disable react-refresh/only-export-components */
import styled from 'styled-components';

const WorksListPageHeaderContainer = ({ className }) => {
	return (
		<header className={className}>
			<div>
				<span className="eyebrow">VAG FAN SERVICE</span>
				<h1>Список выполняемых работ</h1>
				<p>
					Обратите внимание: это общий перечень выполняемых работ. Для получения точного списка работ,
					необходимых при ремонте автомобиля, свяжитесь с менеджером или выберите услугу из готового комплекса
					работ
				</p>
			</div>
		</header>
	);
};

export const WorksListPageHeader = styled(WorksListPageHeaderContainer)`
	margin-bottom: 30px;

	& h1 {
		margin: 10px 0 7px;
		font-size: clamp(25px, 3vw, 34px);
		font-weight: 700;
		letter-spacing: -0.8px;
	}

	& p {
		margin: 0;
		color: #6d6d6d;
		font-size: 16px;
	}

	.eyebrow {
		color: #fdb813;
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 2px;
	}
`;
