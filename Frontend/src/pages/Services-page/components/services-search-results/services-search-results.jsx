import { ServicesListSection } from '../../../../components';
import styled from 'styled-components';

const ServicesSearchResultsContainer = ({ className, title, servicesData, onToggle, addedServicesId }) => {
	return (
		<div className="search-results">
			<div className="search-group">
				<h3>{title}</h3>

				<ServicesListSection worksData={servicesData} onToggle={onToggle} selectedIds={addedServicesId} />
			</div>
		</div>
	);
};
export const ServicesSearchResults = styled(ServicesSearchResultsContainer)``;
