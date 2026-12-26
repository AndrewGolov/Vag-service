import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet } from 'react-router';
import styled from 'styled-components';

import { setUser, loadUserBasket } from './actions';
import { request, getUserBasket } from './utils';
import { WheelLoader } from './components';

const AppContainer = styled.div`
	position: relative;
	min-height: 100vh;
	background: #191a20;
`;

const AuthLoaderOverlay = styled.div`
	position: fixed;
	inset: 0;
	z-index: 9999;

	display: flex;
	align-items: center;
	justify-content: center;

	background: rgba(25, 26, 32, 0.48);

	backdrop-filter: blur(12px);
	-webkit-backdrop-filter: blur(12px);

	animation: overlay-appear 0.25s ease forwards;

	@keyframes overlay-appear {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}
`;

export const App = () => {
	const [isAuthChecked, setIsAuthChecked] = useState(false);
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
			})
			.finally(() => {
				setIsAuthChecked(true);
			});
	}, [dispatch]);

	return (
		<AppContainer>
			<Outlet />

			{!isAuthChecked && (
				<AuthLoaderOverlay>
					<WheelLoader />
				</AuthLoaderOverlay>
			)}
		</AppContainer>
	);
};
