import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet } from 'react-router';

import { setUser, loadUserBasket } from './actions';
import { request, getUserBasket } from './utils';

export const App = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		request('/api/account')
			.then(({ user, error }) => {
				if (error) {
					console.error('Error fetching account data:', error);
					return;
				}
				if (!user) return;
				
				const userBasket = getUserBasket(user.id);

				dispatch(loadUserBasket(userBasket));
				dispatch(setUser(user));
			})
			.catch((error) => {
				console.error('Error fetching account data:', error);
			});
	}, [dispatch]);

	return <Outlet />;
};