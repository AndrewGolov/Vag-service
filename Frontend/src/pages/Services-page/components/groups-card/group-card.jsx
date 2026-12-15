
/* eslint-disable react-refresh/only-export-components */
import { FiArrowUpRight } from 'react-icons/fi';
import { ServiceIcon } from '../../icons';
import styled from 'styled-components';

const GroupCardContainer = ({ className, group }) => {
    return (
        <div className={className}>
            <div className="service-icon">
                <ServiceIcon name={group.name} />
            </div>

            <div className="card-info">
                <span className="card-label">КАТЕГОРИЯ РАБОТ</span>
                <h2>{group.name}</h2>
            </div>

            <span className="card-arrow">
                <FiArrowUpRight />
            </span>
        </div>
    );
};

export const GroupCard = styled(GroupCardContainer)`
    position: relative;
    display: flex;
    align-items: center;
    gap: 17px;
    min-width: 0;
    min-height: 145px;
    padding: 23px;
    overflow: hidden;
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 18px;
    background:
        linear-gradient(145deg, rgba(255,255,255,0.065), transparent 65%),
        rgba(25,27,34,0.78);
    box-shadow:
        0 10px 30px rgba(0,0,0,0.17),
        inset 0 1px 0 rgba(255,255,255,0.045);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    transition:
        transform 0.25s ease,
        border-color 0.25s ease,
        box-shadow 0.25s ease;

    &:hover {
        transform: translateY(-5px);
        border-color: rgba(253,184,19,0.42);
        box-shadow:
            0 16px 35px rgba(0,0,0,0.28),
            0 0 22px rgba(253,184,19,0.07);
    }

    &:hover .service-icon {
        transform: scale(1.08);
        background-color: rgba(253,184,19,0.12);
        box-shadow: 0 0 22px rgba(253,184,19,0.13);
    }

    &:hover .card-arrow {
        transform: translate(2px, -2px);
        background: rgba(253,184,19,0.12);
        color: #fdb813;
    }

    .service-icon {
        display: grid;
        place-items: center;
        flex-shrink: 0;
        width: 62px;
        height: 62px;
        border: 1px solid rgba(253,184,19,0.24);
        border-radius: 17px;
        background:
            radial-gradient(circle, rgba(253,184,19,0.13), transparent 75%),
            rgba(253,184,19,0.045);
        color: #fdb813;
        transition: all 0.25s ease;

        svg {
            width: 32px;
            height: 32px;
        }
    }

    .card-info {
        flex: 1;
        min-width: 0;

        h2 {
            margin: 5px 0 8px;
            color: #f1f1f2;
            font-size: 15px;
            font-weight: 650;
            line-height: 1.4;
        }

        p {
            margin: 0;
            color: #858791;
            font-size: 11px;
            line-height: 1.5;
        }
    }

    .card-label {
        color: #9a9ca5;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 1.3px;
    }

    .card-arrow {
        display: grid;
        place-items: center;
        flex-shrink: 0;
        width: 30px;
        height: 30px;
        border-radius: 9px;
        background: rgba(255,255,255,0.045);
        color: #858791;
        font-size: 17px;
        transition: all 0.25s ease;
    }

    @media (max-width: 700px) {
        min-height: 120px;
        padding: 17px;

        .service-icon {
            width: 54px;
            height: 54px;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;
