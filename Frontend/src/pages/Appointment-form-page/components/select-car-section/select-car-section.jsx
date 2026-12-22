
/* eslint-disable react-refresh/only-export-components */
import { useSelector } from 'react-redux';
import Select from 'react-select';
import styled from 'styled-components';

import { selectAccCars } from '../../../../selector';
import { selectStyles} from '../../utils';

const SelectCarSectionContainer = ({ className, value, onChange }) => {
	const cars = useSelector(selectAccCars);

	return (
		<div className={className}>
			<div className="section-heading">
				<div>
					<h2>Автомобиль</h2>
					<p>Выберите автомобиль из вашего гаража</p>
				</div>
			</div>

			<div className="field">
				<label htmlFor="appointment-car"></label>

				<Select
					inputId="appointment-car"
					options={cars}
					value={value}
					onChange={onChange}
					getOptionLabel={(car)=> `${car.brand} ${car.model} ${car.regNum || ''}`}
					placeholder="Выберите автомобиль"
					noOptionsMessage={() => 'В гараже пока нет автомобилей'}
					styles={selectStyles}
					isSearchable
				/>
			</div>
		</div>
	);
};

export const SelectCarSection = styled(SelectCarSectionContainer)`
	display: flex;
	align-items: center;
	gap: 15px;
	margin-bottom: 18px;

	.section-heading {
		h2 {
			margin: 0 0 5px;
			font-size: 17px;
			font-weight: 650;
		}

		p {
			margin: 0;
			color: #858791;
			font-size: 12px;
		}
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 10px;

		label {
			color: #c5c6cc;
			font-size: 13px;
			font-weight: 600;
		}
	}
`;
