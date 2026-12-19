/* eslint-disable react-refresh/only-export-components */
import styled from 'styled-components';

const ServicesHeaderContainer = ({ className }) => {
	return (
		<header className={className}>
			<div>
				<span className="eyebrow">VAG FAN SERVICE</span>
				<h1>Услуги сервиса</h1>
				<p>Найдите нужную работу или выберите категорию обслуживания</p>
			</div>
		</header>
	);
};

export const ServicesHeader = styled(ServicesHeaderContainer)`
	margin-bottom: 27px;
	& h1 {
		margin: 10px 0 7px;
		font-size: clamp(25px, 3vw, 34px);
		font-weight: 700;
		letter-spacing: -0.8px;
	}
	& p {
		margin: 0;
		color: #92949c;
		font-size: 13px;
	}

	.eyebrow {
		color: #fdb813;
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 2px;
	}
`;
