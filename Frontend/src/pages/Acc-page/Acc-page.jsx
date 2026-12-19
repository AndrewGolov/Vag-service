/* eslint-disable react-refresh/only-export-components */

import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link, Outlet } from 'react-router';
import { FiShoppingCart } from 'react-icons/fi';
import styled from 'styled-components';

import { selectSelectedWorksId, selectServerError } from '../../selector';
import { NavigationMenu } from './components';
import { AuthButton, ErrorModal, LogoLink, Modal, UserBar } from '../../components';

const AccPageContainer = ({ className }) => {
    const serverError = useSelector(selectServerError);
    const basket = useSelector(selectSelectedWorksId);

    useEffect(() => {
        localStorage.setItem('basketsServices', JSON.stringify(basket));
    }, [basket]);

    return (
        <div className={className}>
            <aside className="aside-panel">
                <header className="header">
                    <LogoLink url="/account" />
                </header>

                <NavigationMenu />

                <Link to="/account/basket" className="basket-link">
                    <span className="basket-icon">
                        <FiShoppingCart />
                    </span>

                    <span className="basket-label">Корзина</span>

                    <span className="basket-count">{basket.length}</span>
                </Link>

                <div className="user-bar">
                    <UserBar />
                </div>

                <footer className="sidebar-footer">
                    <AuthButton />
                    <span className="footer-caption">VAG FAN SERVICE</span>
                </footer>
            </aside>

            <main className="main-wrapper">
                <Outlet />
            </main>

            <Modal />
            {serverError && <ErrorModal />}
        </div>
    );
};

export const AccPage = styled(AccPageContainer)`
    display: flex;
    min-height: 100vh;
    width: 100%;
    max-width: 2048px;
    margin: 0 auto;
    color: #e6e7e9;
    background: #202229;

    .aside-panel {
        position: sticky;
        top: 0;
        z-index: 2;

        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        gap: 28px;

        width: clamp(240px, 20%, 300px);
        height: 100vh;
        padding: 25px 20px;

        background: rgba(23, 25, 30, 0.94);
        border-right: 1px solid rgba(255, 255, 255, 0.07);
        box-shadow: 10px 0 35px rgba(0, 0, 0, 0.15);

        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
    }

    .header {
        padding-bottom: 22px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    /* Корзина */

    .basket-link {
        position: relative;

        display: flex;
        align-items: center;
        gap: 12px;

        min-height: 52px;
        padding: 0 14px;

        color: #c5c6cc;
        text-decoration: none;

        background: linear-gradient(
            110deg,
            rgba(253, 184, 19, 0.055),
            rgba(255, 255, 255, 0.015)
        );
        border: 1px solid rgba(255, 255, 255, 0.075);
        border-radius: 12px;

        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.025);

        transition:
            color 0.2s ease,
            border-color 0.2s ease,
            background 0.2s ease,
            box-shadow 0.2s ease;

        &:hover {
            color: #f1f1f2;
            border-color: rgba(253, 184, 19, 0.35);
            background: rgba(253, 184, 19, 0.07);
            box-shadow: 0 0 18px rgba(253, 184, 19, 0.045);
        }

        &:hover .basket-icon {
            color: #fdb813;
        }
    }

    .basket-icon {
        display: flex;
        align-items: center;
        justify-content: center;

        color: #a4a6ae;
        font-size: 19px;

        transition: color 0.2s ease;
    }

    .basket-label {
        flex: 1;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.2px;
    }

    .basket-count {
        display: flex;
        align-items: center;
        justify-content: center;

        min-width: 24px;
        height: 24px;
        padding: 0 6px;

        color: #191a20;
        font-size: 11px;
        font-weight: 800;

        background: #fdb813;
        border-radius: 7px;
    }

    /* UserBar */

    .user-bar {
        display: flex;
        align-items: center;

        width: 100%;
        min-height: 68px;
        margin-top: auto;
        padding: 12px;

        background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.045),
            rgba(255, 255, 255, 0.015)
        );

        border: 1px solid rgba(255, 255, 255, 0.075);
        border-radius: 13px;

        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.025);

        /* Внутренний компонент занимает ширину контейнера */
        & > * {
            width: 100%;
        }
    }

    /* Нижняя часть панели */

    .sidebar-footer {
        display: flex;
        flex-direction: column;
        gap: 12px;

        margin-top: 0;
        padding-top: 18px;

        border-top: 1px solid rgba(255, 255, 255, 0.08);
    }

    .footer-caption {
        color: #555862;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 2px;
        text-align: center;
    }

    /* Основная область */

    .main-wrapper {
        position: relative;
        isolation: isolate;

        flex: 1;
        min-width: 0;
        min-height: 100vh;

        background:
            radial-gradient(ellipse at 85% 10%, rgba(253, 184, 19, 0.07), transparent 35%),
            radial-gradient(ellipse at 15% 85%, rgba(229, 57, 53, 0.06), transparent 35%),
            linear-gradient(135deg, #24262e 0%, #1b1d23 100%);

        &::before {
            content: '';
            position: absolute;
            inset: 0;
            z-index: -1;
            pointer-events: none;

            background-image: linear-gradient(
                rgba(255, 255, 255, 0.012) 1px,
                transparent 1px
            );
            background-size: 100% 4px;
        }
    }

    @media (max-width: 768px) {
        flex-direction: column;

        .aside-panel {
            position: relative;

            width: 100%;
            height: auto;
            min-height: unset;
            gap: 18px;
            padding: 18px;

            border-right: none;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .header {
            padding-bottom: 16px;
        }

        .user-bar {
            margin-top: 0;
        }

        .sidebar-footer {
            padding-top: 14px;
        }

        .main-wrapper {
            min-height: calc(100vh - 250px);
            padding: 20px;
        }
    }
`;