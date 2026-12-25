/* eslint-disable react-refresh/only-export-components */
import { Link } from 'react-router';
import styled from 'styled-components';

const ErrorPageContainer = ({ className, errorMessage }) => {
	return (
		<main className={className}>
			<div className="background-glow glow-yellow" />
			<div className="background-glow glow-red" />

			{/* Декоративные частицы */}
			<div className="effects" aria-hidden="true">
				<div className="firework firework-one">
					{Array.from({ length: 10 }, (_, i) => <span key={i} />)}
				</div>

				<div className="firework firework-two">
					{Array.from({ length: 10 }, (_, i) => <span key={i} />)}
				</div>

				<div className="firework firework-three">
					{Array.from({ length: 8 }, (_, i) => <span key={i} />)}
				</div>
			</div>

			<section className="error-card">
				<div className="card-glow" />

				<div className="error-content">
					<div className="error-icon">
						<svg
							viewBox="0 0 48 48"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.7"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							<path d="M24 5 41 12v11c0 10.5-7.2 17.2-17 20C14.2 40.2 7 33.5 7 23V12L24 5Z" />
							<path d="M24 16v9" />
							<circle cx="24" cy="31" r="1" fill="currentColor" />
						</svg>
					</div>

					<span className="eyebrow">VAG FAN SERVICE</span>

					<h1>Что-то пошло не так</h1>

					<div className="divider">
						<span />
					</div>

					<Link to="/" className="home-link">
						<span>ПЕРЕЙТИ НА ГЛАВНУЮ СТРАНИЦУ</span>
						<span className="link-arrow">→</span>
					</Link>

					<p className="error-message" role="alert">
						{errorMessage}
					</p>

					<span className="footer-caption">
						SYSTEM NOTIFICATION <span>•</span> VAG SERVICE
					</span>
				</div>
			</section>

			<div className="bottom-decoration" aria-hidden="true">
				<span>VAG</span>
				<div />
				<span>FAN SERVICE</span>
			</div>
		</main>
	);
};

export const ErrorPage = styled(ErrorPageContainer)`
	position: relative;
	isolation: isolate;

	display: flex;
	align-items: center;
	justify-content: center;

	width: 100%;
	min-height: 100vh;
	padding: 30px 20px;

	overflow: hidden;

	background:
		radial-gradient(ellipse at 50% 45%, rgba(39, 40, 48, 0.8), transparent 55%),
		linear-gradient(145deg, #191a20, #202128 50%, #18191f);

	color: #f1f1f2;

	/* Фоновые свечения */

	.background-glow {
		position: absolute;
		z-index: -1;
		width: 450px;
		height: 450px;
		border-radius: 50%;
		filter: blur(100px);
		pointer-events: none;
		animation: glow-appearance 1.8s ease-out both;
	}

	.glow-yellow {
		top: -180px;
		left: -130px;
		background: rgba(253, 184, 19, 0.12);
	}

	.glow-red {
		right: -180px;
		bottom: -180px;
		background: rgba(237, 28, 36, 0.11);
		animation-delay: 0.25s;
	}

	/* Анимация частиц */

	.effects {
		position: absolute;
		inset: 0;
		z-index: -1;
		overflow: hidden;
		pointer-events: none;
	}

	.firework {
		position: absolute;
		width: 4px;
		height: 4px;
	}

	.firework span {
		position: absolute;
		top: 0;
		left: 0;

		width: 4px;
		height: 9px;
		border-radius: 3px;

		background: #fdb813;
		opacity: 0;

		animation: particle-burst 1.5s cubic-bezier(0.15, 0.75, 0.3, 1) both;
	}

	.firework span:nth-child(3n) {
		background: #ed1c24;
	}

	.firework span:nth-child(2n) {
		width: 3px;
		height: 3px;
		border-radius: 50%;
	}

	.firework-one {
		top: 24%;
		left: 23%;
	}

	.firework-two {
		top: 28%;
		right: 23%;
	}

	.firework-three {
		right: 18%;
		bottom: 19%;
	}

	.firework-one span:nth-child(1) { --x: -65px; --y: -55px; }
	.firework-one span:nth-child(2) { --x: 0px; --y: -85px; }
	.firework-one span:nth-child(3) { --x: 65px; --y: -55px; }
	.firework-one span:nth-child(4) { --x: 85px; --y: 0px; }
	.firework-one span:nth-child(5) { --x: 65px; --y: 60px; }
	.firework-one span:nth-child(6) { --x: 0px; --y: 85px; }
	.firework-one span:nth-child(7) { --x: -65px; --y: 60px; }
	.firework-one span:nth-child(8) { --x: -85px; --y: 0px; }
	.firework-one span:nth-child(9) { --x: -35px; --y: 75px; }
	.firework-one span:nth-child(10) { --x: 35px; --y: -75px; }

	.firework-two span:nth-child(1) { --x: -60px; --y: -45px; }
	.firework-two span:nth-child(2) { --x: 0px; --y: -75px; }
	.firework-two span:nth-child(3) { --x: 60px; --y: -45px; }
	.firework-two span:nth-child(4) { --x: 75px; --y: 0px; }
	.firework-two span:nth-child(5) { --x: 60px; --y: 50px; }
	.firework-two span:nth-child(6) { --x: 0px; --y: 75px; }
	.firework-two span:nth-child(7) { --x: -60px; --y: 50px; }
	.firework-two span:nth-child(8) { --x: -75px; --y: 0px; }
	.firework-two span:nth-child(9) { --x: 35px; --y: 65px; }
	.firework-two span:nth-child(10) { --x: -35px; --y: -65px; }

	.firework-three span:nth-child(1) { --x: -55px; --y: -45px; }
	.firework-three span:nth-child(2) { --x: 0px; --y: -65px; }
	.firework-three span:nth-child(3) { --x: 55px; --y: -45px; }
	.firework-three span:nth-child(4) { --x: 65px; --y: 0px; }
	.firework-three span:nth-child(5) { --x: 55px; --y: 45px; }
	.firework-three span:nth-child(6) { --x: 0px; --y: 65px; }
	.firework-three span:nth-child(7) { --x: -55px; --y: 45px; }
	.firework-three span:nth-child(8) { --x: -65px; --y: 0px; }

	.firework-two span {
		animation-delay: 0.25s;
	}

	.firework-three span {
		animation-delay: 0.45s;
	}

	/* Основная карточка */

	.error-card {
		position: relative;

		width: 100%;
		max-width: 560px;
		padding: 55px 45px;

		background: linear-gradient(
			145deg,
			rgba(255, 255, 255, 0.085),
			rgba(255, 255, 255, 0.025)
		);

		border: 1px solid rgba(255, 255, 255, 0.12);
		border-radius: 24px;

		box-shadow:
			0 30px 90px rgba(0, 0, 0, 0.4),
			inset 0 1px 0 rgba(255, 255, 255, 0.05);

		backdrop-filter: blur(24px);
		-webkit-backdrop-filter: blur(24px);

		overflow: hidden;

		animation: card-appearance 0.8s cubic-bezier(0.2, 0.75, 0.25, 1) both;
	}

	.error-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;

		width: 100%;
		height: 2px;

		background: linear-gradient(
			90deg,
			transparent,
			#fdb813,
			#ed1c24,
			#fdb813,
			transparent
		);

		background-size: 200% 100%;
		animation: border-flow 4s linear infinite;
	}

	.card-glow {
		position: absolute;
		top: -130px;
		left: 50%;

		width: 300px;
		height: 250px;

		transform: translateX(-50%);
		background: rgba(253, 184, 19, 0.08);
		filter: blur(75px);

		pointer-events: none;
	}

	.error-content {
		position: relative;
		z-index: 1;

		display: flex;
		align-items: center;
		flex-direction: column;

		text-align: center;
	}

	/* Иконка */

	.error-icon {
		display: flex;
		align-items: center;
		justify-content: center;

		width: 76px;
		height: 76px;
		margin-bottom: 27px;

		border: 1px solid rgba(253, 184, 19, 0.35);
		border-radius: 23px;

		background: linear-gradient(
			145deg,
			rgba(253, 184, 19, 0.15),
			rgba(237, 28, 36, 0.055)
		);

		color: #fdb813;

		box-shadow:
			0 0 35px rgba(253, 184, 19, 0.1),
			inset 0 1px 0 rgba(255, 255, 255, 0.08);

		animation: icon-appearance 0.8s 0.25s ease both;

		svg {
			width: 39px;
			height: 39px;
		}
	}

	.eyebrow {
		color: #fdb813;
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 4px;
	}

	h1 {
		margin: 16px 0 0;

		color: #f5f5f7;
		font-size: clamp(24px, 4vw, 32px);
		font-weight: 750;
		letter-spacing: -0.8px;
		line-height: 1.25;

		animation: text-appearance 0.6s 0.2s ease both;
	}

	.divider {
		display: flex;
		align-items: center;
		justify-content: center;

		width: 100%;
		margin: 25px 0;

		span {
			width: 45px;
			height: 3px;
			border-radius: 5px;

			background: linear-gradient(90deg, #fdb813, #ed1c24);
			box-shadow: 0 0 15px rgba(253, 184, 19, 0.3);
		}
	}

	/* Ссылка на главную */

	.home-link {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 12px;

		margin-top: 2px;
		padding: 12px 18px;

		background: rgba(253, 184, 19, 0.09);
		border: 1px solid rgba(253, 184, 19, 0.3);
		border-radius: 10px;

		color: #fdb813;
		font-size: 11px;
		font-weight: 750;
		letter-spacing: 1px;
		text-decoration: none;

		transition:
			background 0.25s ease,
			border-color 0.25s ease,
			transform 0.25s ease,
			box-shadow 0.25s ease;

		&:hover {
			background: rgba(253, 184, 19, 0.16);
			border-color: rgba(253, 184, 19, 0.65);
			transform: translateY(-2px);
			box-shadow: 0 6px 20px rgba(253, 184, 19, 0.1);
		}

		&:active {
			transform: scale(0.98);
		}

		&:focus-visible {
			outline: 2px solid #fdb813;
			outline-offset: 4px;
		}

		.link-arrow {
			font-size: 17px;
			transition: transform 0.2s ease;
		}

		&:hover .link-arrow {
			transform: translateX(4px);
		}
	}

	/* Сообщение ошибки */

	.error-message {
		max-width: 380px;
		margin: 22px 0 0;

		color: #a7a9b2;
		font-size: 13px;
		font-weight: 450;
		line-height: 1.65;
		letter-spacing: 0.1px;

		overflow-wrap: anywhere;

		animation: text-appearance 0.6s 0.35s ease both;
	}

	.footer-caption {
		margin-top: 37px;

		color: #666a76;
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 2px;

		span {
			padding: 0 5px;
			color: #fdb813;
		}
	}

	/* Нижняя декоративная подпись */

	.bottom-decoration {
		position: absolute;
		bottom: 25px;

		display: flex;
		align-items: center;
		gap: 12px;

		color: rgba(255, 255, 255, 0.2);
		font-size: 9px;
		font-weight: 750;
		letter-spacing: 2px;

		animation: text-appearance 1s 0.5s ease both;

		div {
			width: 30px;
			height: 1px;
			background: rgba(253, 184, 19, 0.35);
		}
	}

	/* Анимации */

	@keyframes card-appearance {
		from {
			opacity: 0;
			transform: translateY(35px) scale(0.94);
			filter: blur(8px);
		}

		to {
			opacity: 1;
			transform: translateY(0) scale(1);
			filter: blur(0);
		}
	}

	@keyframes icon-appearance {
		from {
			opacity: 0;
			transform: scale(0.4) rotate(-20deg);
		}

		70% {
			transform: scale(1.12) rotate(5deg);
		}

		to {
			opacity: 1;
			transform: scale(1) rotate(0);
		}
	}

	@keyframes text-appearance {
		from {
			opacity: 0;
			transform: translateY(12px);
		}

		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes glow-appearance {
		from {
			opacity: 0;
			transform: scale(0.7);
		}

		to {
			opacity: 1;
			transform: scale(1);
		}
	}

	@keyframes border-flow {
		from {
			background-position: 0% 50%;
		}

		to {
			background-position: 200% 50%;
		}
	}

	@keyframes particle-burst {
		0% {
			opacity: 0;
			transform: translate(0, 0) scale(0.2) rotate(0);
		}

		15% {
			opacity: 1;
		}

		75% {
			opacity: 0.85;
		}

		100% {
			opacity: 0;
			transform: translate(var(--x), var(--y)) scale(0.5) rotate(180deg);
		}
	}

	/* Адаптивность */

	@media (max-width: 600px) {
		padding: 20px 16px;

		.error-card {
			padding: 42px 23px;
			border-radius: 19px;
		}

		.error-icon {
			width: 65px;
			height: 65px;
			border-radius: 19px;

			svg {
				width: 34px;
				height: 34px;
			}
		}

		.home-link {
			width: 100%;
			max-width: 280px;
			font-size: 10px;
		}

		.error-message {
			max-width: 320px;
			font-size: 12px;
			line-height: 1.6;
		}

		.footer-caption {
			margin-top: 28px;
			font-size: 8px;
			letter-spacing: 1.5px;
		}

		.firework-three {
			display: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		*,
		*::before,
		*::after {
			animation: none !important;
			transition: none !important;
		}
	}
`;