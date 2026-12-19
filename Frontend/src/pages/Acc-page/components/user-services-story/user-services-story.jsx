/* eslint-disable react-refresh/only-export-components */

import {
    FiCalendar,
    FiClock,
    FiTool,
    FiFileText,
    FiCheckCircle,
    FiAlertCircle,
    FiArrowUpRight,
} from 'react-icons/fi';
import styled from 'styled-components';

// Временные демонстрационные данные
const appointments = [
    {
        id: 1,
        date: '18.12.2026',
        time: '10:00',
        car: 'Volkswagen Passat B8',
        regNum: 'А123АА 777',
        works: ['Замена моторного масла', 'Замена масляного фильтра'],
        price: 6500,
        duration: 60,
        status: 'completed',
        statusLabel: 'Выполнено',
        orderNumber: 'VS-00124',
    },
    {
        id: 2,
        date: '05.11.2026',
        time: '12:30',
        car: 'Volkswagen Passat B8',
        regNum: 'А123АА 777',
        works: ['Диагностика ходовой части'],
        price: 2500,
        duration: 45,
        status: 'completed',
        statusLabel: 'Выполнено',
        orderNumber: 'VS-00108',
    },
    {
        id: 3,
        date: '24.12.2026',
        time: '11:00',
        car: 'Volkswagen Passat B8',
        regNum: 'А123АА 777',
        works: ['Замена передних тормозных колодок'],
        price: 4800,
        duration: 90,
        status: 'awaiting',
        statusLabel: 'Ожидает обслуживания',
        orderNumber: 'VS-00131',
    },
];

const UserServicesStoryContainer = ({ className }) => {
    const completedAppointments = appointments.filter(
        ({ status }) => status === 'completed',
    );

    const totalSpent = completedAppointments.reduce(
        (total, { price }) => total + price,
        0,
    );

    return (
        <main className={className}>
            <header className="page-header">
                <div>
                    <span className="page-eyebrow">ЛИЧНЫЙ КАБИНЕТ</span>
                    <h1>История обслуживания</h1>
                    <p>
                        Здесь хранится история ваших записей, выполненных работ
                        и заказ-нарядов.
                    </p>
                </div>
            </header>

            <section className="statistics">
                <div className="stat-card">
                    <span className="stat-icon">
                        <FiCalendar />
                    </span>
                    <div className="stat-info">
                        <span className="stat-label">Всего записей</span>
                        <strong>{appointments.length}</strong>
                    </div>
                </div>

                <div className="stat-card">
                    <span className="stat-icon completed-icon">
                        <FiCheckCircle />
                    </span>
                    <div className="stat-info">
                        <span className="stat-label">Выполнено</span>
                        <strong>{completedAppointments.length}</strong>
                    </div>
                </div>

                <div className="stat-card">
                    <span className="stat-icon price-icon">
                        <FiTool />
                    </span>
                    <div className="stat-info">
                        <span className="stat-label">Потрачено</span>
                        <strong>{totalSpent.toLocaleString('ru-RU')} ₽</strong>
                    </div>
                </div>
            </section>

            <section className="history-section">
                <div className="section-heading">
                    <div>
                        <span className="section-eyebrow">ОБСЛУЖИВАНИЕ</span>
                        <h2>Ваши записи</h2>
                    </div>

                    <span className="records-count">
                        {appointments.length} записи
                    </span>
                </div>

                <div className="history-list">
                    {appointments.map((appointment) => (
                        <article className="history-card" key={appointment.id}>
                            <div className="card-header">
                                <div className="order-info">
                                    <span className="order-number">
                                        Заказ-наряд {appointment.orderNumber}
                                    </span>
                                    <span className={`status ${appointment.status}`}>
                                        {appointment.status === 'completed' ? (
                                            <FiCheckCircle />
                                        ) : (
                                            <FiAlertCircle />
                                        )}
                                        {appointment.statusLabel}
                                    </span>
                                </div>

                                <span className="car-name">
                                    {appointment.car}
                                </span>
                                <span className="car-reg">
                                    {appointment.regNum}
                                </span>
                            </div>

                            <div className="card-content">
                                <div className="appointment-meta">
                                    <span>
                                        <FiCalendar />
                                        {appointment.date}
                                    </span>
                                    <span>
                                        <FiClock />
                                        {appointment.time}
                                    </span>
                                </div>

                                <div className="works-block">
                                    <span className="block-label">
                                        Выполняемые работы
                                    </span>

                                    <ul>
                                        {appointment.works.map((work) => (
                                            <li key={work}>{work}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="card-footer">
                                <div className="appointment-total">
                                    <span>Стоимость</span>
                                    <strong>
                                        {appointment.price.toLocaleString('ru-RU')} ₽
                                    </strong>
                                    <small>{appointment.duration} мин.</small>
                                </div>

                                <button
                                    type="button"
                                    className="order-button"
                                    disabled={appointment.status !== 'completed'}
                                >
                                    <FiFileText />
                                    <span>Заказ-наряд</span>
                                    <FiArrowUpRight />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
};

export const UserServicesStory = styled(UserServicesStoryContainer)`
    width: 100%;
    max-width: 1440px;
    margin: 0 auto;
    padding: 38px 42px 60px;

    .page-header {
        margin-bottom: 30px;

        h1 {
            margin: 9px 0 10px;
            color: #f1f1f2;
            font-size: clamp(24px, 3vw, 32px);
            font-weight: 750;
            letter-spacing: -0.7px;
        }

        p {
            max-width: 650px;
            margin: 0;
            color: #92949e;
            font-size: 13px;
            line-height: 1.7;
        }
    }

    .page-eyebrow,
    .section-eyebrow {
        color: #fdb813;
        font-size: 10px;
        font-weight: 750;
        letter-spacing: 1.8px;
    }

    /* Статистика */

    .statistics {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
        margin-bottom: 42px;
    }

    .stat-card {
        display: flex;
        align-items: center;
        gap: 15px;
        min-height: 100px;
        padding: 20px;

        background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.045),
            rgba(255, 255, 255, 0.015)
        );

        border: 1px solid rgba(255, 255, 255, 0.07);
        border-radius: 15px;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.025);
    }

    .stat-icon {
        display: grid;
        place-items: center;
        flex-shrink: 0;
        width: 43px;
        height: 43px;

        color: #fdb813;
        font-size: 19px;
        background: rgba(253, 184, 19, 0.09);
        border: 1px solid rgba(253, 184, 19, 0.12);
        border-radius: 12px;
    }

    .completed-icon {
        color: #55c995;
        background: rgba(85, 201, 149, 0.09);
        border-color: rgba(85, 201, 149, 0.12);
    }

    .price-icon {
        color: #8ca9ff;
        background: rgba(140, 169, 255, 0.09);
        border-color: rgba(140, 169, 255, 0.12);
    }

    .stat-info {
        display: flex;
        flex-direction: column;
        gap: 7px;
        min-width: 0;

        strong {
            color: #f1f1f2;
            font-size: 21px;
            font-weight: 750;
        }
    }

    .stat-label {
        color: #92949e;
        font-size: 11px;
    }

    /* История записей */

    .history-section {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .section-heading {
        display: flex;
        align-items: center;
        justify-content: space-between;

        h2 {
            margin: 7px 0 0;
            color: #f1f1f2;
            font-size: 20px;
            font-weight: 700;
        }
    }

    .records-count {
        padding: 7px 11px;
        color: #a4a6ae;
        font-size: 11px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.07);
        border-radius: 8px;
    }

    .history-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .history-card {
        overflow: hidden;
        background: linear-gradient(
            125deg,
            rgba(255, 255, 255, 0.035),
            rgba(255, 255, 255, 0.012)
        );

        border: 1px solid rgba(255, 255, 255, 0.075);
        border-radius: 15px;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.02);

        transition: border-color 0.2s ease;

        &:hover {
            border-color: rgba(253, 184, 19, 0.23);
        }
    }

    .card-header {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px 18px;
        padding: 18px 20px;

        border-bottom: 1px solid rgba(255, 255, 255, 0.065);
    }

    .order-info {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        width: 100%;
    }

    .order-number {
        color: #858894;
        font-size: 11px;
        font-weight: 600;
    }

    .status {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 9px;
        font-size: 10px;
        font-weight: 650;
        border-radius: 6px;

        &.completed {
            color: #63d5a2;
            background: rgba(85, 201, 149, 0.09);
        }

        &.awaiting {
            color: #fdb813;
            background: rgba(253, 184, 19, 0.09);
        }
    }

    .car-name {
        color: #e6e7e9;
        font-size: 14px;
        font-weight: 700;
    }

    .car-reg {
        padding: 4px 8px;
        color: #a4a6ae;
        font-size: 10px;
        letter-spacing: 0.4px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.07);
        border-radius: 5px;
    }

    .card-content {
        display: grid;
        grid-template-columns: 190px minmax(0, 1fr);
        gap: 25px;
        padding: 20px;
    }

    .appointment-meta {
        display: flex;
        flex-direction: column;
        gap: 12px;

        span {
            display: flex;
            align-items: center;
            gap: 9px;
            color: #b2b4bc;
            font-size: 12px;
        }

        svg {
            color: #fdb813;
            font-size: 15px;
        }
    }

    .works-block {
        min-width: 0;

        .block-label {
            color: #777a84;
            font-size: 10px;
            font-weight: 650;
            letter-spacing: 0.5px;
        }

        ul {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin: 11px 0 0;
            padding-left: 17px;
        }

        li {
            padding-left: 3px;
            color: #d1d2d7;
            font-size: 12px;
            line-height: 1.5;

            &::marker {
                color: #fdb813;
            }
        }
    }

    .card-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        padding: 15px 20px;

        background: rgba(0, 0, 0, 0.12);
        border-top: 1px solid rgba(255, 255, 255, 0.065);
    }

    .appointment-total {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;

        span {
            color: #858894;
            font-size: 11px;
        }

        strong {
            color: #fdb813;
            font-size: 16px;
            font-weight: 750;
        }

        small {
            color: #777a84;
            font-size: 10px;
        }
    }

    .order-button {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 36px;
        padding: 0 12px;

        color: #e6e7e9;
        font-family: inherit;
        font-size: 11px;
        font-weight: 600;

        background: rgba(255, 255, 255, 0.045);
        border: 1px solid rgba(255, 255, 255, 0.09);
        border-radius: 8px;

        cursor: pointer;
        transition: all 0.2s ease;

        &:not(:disabled):hover {
            color: #fdb813;
            border-color: rgba(253, 184, 19, 0.3);
            background: rgba(253, 184, 19, 0.06);
        }

        &:disabled {
            opacity: 0.35;
            cursor: not-allowed;
        }
    }

    @media (max-width: 1000px) {
        padding: 30px 25px;

        .statistics {
            gap: 10px;
        }

        .stat-card {
            padding: 15px;
        }

        .card-content {
            grid-template-columns: 150px minmax(0, 1fr);
        }
    }

    @media (max-width: 700px) {
        padding: 25px 16px 40px;

        .statistics {
            grid-template-columns: 1fr;
            gap: 10px;
            margin-bottom: 30px;
        }

        .stat-card {
            min-height: 75px;
        }

        .stat-icon {
            width: 38px;
            height: 38px;
        }

        .card-header {
            padding: 15px;
        }

        .card-content {
            grid-template-columns: 1fr;
            gap: 18px;
            padding: 15px;
        }

        .appointment-meta {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 15px;
        }

        .card-footer {
            align-items: flex-start;
            flex-direction: column;
            padding: 15px;
        }

        .order-button {
            justify-content: center;
            width: 100%;
        }
    }
`;