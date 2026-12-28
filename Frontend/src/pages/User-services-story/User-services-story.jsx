/* eslint-disable react-refresh/only-export-components */

import styled from 'styled-components';

const UserServicesStoryContainer = ({ className }) => {
	return (
		<main className={className}>
			<h1>Мои записи</h1>
		</main>
	);
};

export const UserServicesStory = styled(UserServicesStoryContainer)`
	width: 100%;
	max-width: 1440px;
	margin: 0 auto;
	padding: 38px 42px 60px;
`;
