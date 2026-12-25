import { LimitedAccess } from '../../components';
import { ROLE } from '../../constants';
import { Outlet } from 'react-router';

export const ManagerPage = ({ className }) => {
	return (
		<div className={className}>
			<LimitedAccess accessRoles={[ROLE.ADMIN, ROLE.MANAGER]} showError={true}>
				<Outlet />
			</LimitedAccess>
		</div>
	);
};
