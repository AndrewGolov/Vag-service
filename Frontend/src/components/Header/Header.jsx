/* eslint-disable react-refresh/only-export-components */
import { NavPanel } from './components';
import { AuthButton } from '../Auth-button/Auth-button';
import { LogoLink } from '../Logo-link/Logo-link';
import { Link } from 'react-router';
import { FiArrowDownRight } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { selectUser } from '../../selector';
import styled from 'styled-components';

const HeaderContainer = ({ className }) => {
	const user = useSelector(selectUser);

	return (
		<header className={className}>
			<div className="header-container">
				<LogoLink />
				<NavPanel />

				<div className="auth-container">
					<AuthButton />

					{user.login && (
						<Link to="/account" className="account-link">
							<FiArrowDownRight className="account-icon" />
							<span>Вернуться в личный кабинет</span>
						</Link>
					)}
				</div>
			</div>
		</header>
	);
};

export const Header = styled(HeaderContainer)`
	display: flex;
	width: 100%;
	align-items: center;
	justify-content: center;
	padding: 1rem;

	background: rgba(25, 26, 32, 0.92);
	border-bottom: 1px solid rgba(255, 255, 255, 0.07);

	backdrop-filter: blur(18px);
	-webkit-backdrop-filter: blur(18px);

	color: #fff;
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	z-index: 1000;

	.header-container {
		display: flex;
		max-width: 2048px;
		width: 100%;
		flex-grow: 1;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		padding: 0 20px;
	}

	.auth-container {
		display: flex;
		align-items: center;
		gap: 20px;
	}

	.account-link {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10px;

		padding: 8px 12px;
		border: 1px solid #fdb813;
		border-radius: 3px;

		background: transparent;
		color: #fdb813;

		text-decoration: none;
		font-family: inherit;
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 2px;
		text-transform: uppercase;
		white-space: nowrap;

		cursor: pointer;
		transition: all 0.2s ease;

		svg {
			width: 20px;
			height: 20px;
			flex-shrink: 0;
			stroke: currentColor;
			stroke-width: 1.7;
			transition: transform 0.2s ease;
		}

		&:hover {
			color: #e53935;
			border-color: #e53935;
			background: rgba(229, 57, 53, 0.06);

			.account-icon {
				transform: translate(2px, 2px);
			}
		}

		&:active {
			background: rgba(229, 57, 53, 0.12);
		}

		&:focus-visible {
			outline: 2px solid #fdb813;
			outline-offset: 3px;
		}
	}

	@media (max-width: 900px) {
		.header-container {
			gap: 12px;
			padding: 0 10px;
		}

		.auth-container {
			gap: 12px;
		}

		.account-link {
			padding: 8px 10px;
			font-size: 12px;
			letter-spacing: 1px;
		}
	}

	@media (max-width: 600px) {
		.account-link span {
			display: none;
		}

		.account-link {
			width: 38px;
			height: 38px;
			padding: 0;
		}
	}
`;
