import { useSelector } from 'react-redux';
import { selectUser } from '../../selector';
import { checkAccess } from '../../utils';
import { ErrorPage } from '../../pages';

export const LimitedAccess = ({ children, accessRoles, showError = false }) => {
	const user = useSelector(selectUser);

	if (!user?.id) {
		return showError ? (
			<ErrorPage errorMessage="Доступно только зарегистрированным пользователям" />
		) : null;
	}

	const blockedAccess = checkAccess(accessRoles, user.roleId);

	if (blockedAccess) {
		return showError ? <ErrorPage errorMessage={blockedAccess} /> : null;
	}

	return children;
};