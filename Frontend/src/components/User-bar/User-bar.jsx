/* eslint-disable react-refresh/only-export-components */

import { useSelector } from 'react-redux';
import { Link } from 'react-router';
import { selectUser } from '../../selector';
import styled from 'styled-components';

const UserBarContainer = ({ className }) => {
    const user = useSelector(selectUser);

    return (
        <Link to="/account/profile" className={className}>
            <div className="user-info">
                <span className="user-avatar">
                    {user?.login?.charAt(0).toUpperCase()}
                </span>

                <div className="user-details">
                    <span className="user-label">Личный кабинет</span>
                    <span className="user-login">{user?.login}</span>
                </div>
            </div>
        </Link>
    );
};

export const UserBar = styled(UserBarContainer)`
    display: flex;
    align-items: center;
    width: 100%;
    min-width: 0;
    padding: 10px;

    color: inherit;
    text-decoration: none;
    cursor: pointer;

    border: 1px solid transparent;
    border-radius: 12px;

    transition:
        background 0.2s ease,
        border-color 0.2s ease,
        transform 0.2s ease;

    &:hover {
        background: rgba(253, 184, 19, 0.045);
        border-color: rgba(253, 184, 19, 0.2);
    }

    &:active {
        background: rgba(253, 184, 19, 0.09);
        transform: scale(0.985);
    }

    &:focus-visible {
        outline: 2px solid #fdb813;
        outline-offset: 3px;
    }

    .user-info {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-width: 0;
    }

    .user-avatar {
        display: grid;
        place-items: center;
        flex-shrink: 0;

        width: 40px;
        height: 40px;

        color: #191a20;
        font-size: 15px;
        font-weight: 800;

        background: linear-gradient(135deg, #fdb813, #d98b00);
        border: 2px solid rgba(253, 184, 19, 0.2);
        border-radius: 12px;

        box-shadow: 0 3px 12px rgba(253, 184, 19, 0.12);
    }

    .user-details {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
    }

    .user-label {
        color: #777a84;
        font-size: 10px;
        font-weight: 500;
        letter-spacing: 0.4px;
    }

    .user-login {
        overflow: hidden;

        color: #e6e7e9;
        font-size: 13px;
        font-weight: 650;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`;