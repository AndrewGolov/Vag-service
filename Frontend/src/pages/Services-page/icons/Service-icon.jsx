export const ServiceIcon = ({ name }) => {
    const icons = {
        'ТО': (
            <>
                <path d="M12 3v2" />
                <path d="M12 19v2" />
                <path d="M3 12h2" />
                <path d="M19 12h2" />
                <circle cx="12" cy="12" r="7" />
                <path d="M12 8v4l3 2" />
            </>
        ),
        'Двигатель': (
            <>
                <path d="M4 10h3l2-3h6l2 3h3v8h-3l-2 2H9l-2-2H4z" />
                <path d="M9 7V4h6v3" />
                <path d="M20 12h2v4h-2" />
                <path d="M8 13h3v3H8z" />
                <path d="M14 12h3" />
            </>
        ),
        'Тормозная система': (
            <>
                <circle cx="12" cy="12" r="8" />
                <circle cx="12" cy="12" r="3" />
                <path d="M12 4v5" />
                <path d="M19 9l-4 2" />
                <path d="M17 17l-4-3" />
                <path d="M7 17l4-3" />
                <path d="M5 9l4 2" />
            </>
        ),
        'Система охлаждения': (
            <>
                <path d="M12 3v18" />
                <path d="M4.2 7.5l15.6 9" />
                <path d="M4.2 16.5l15.6-9" />
                <path d="M9 5l3 2 3-2" />
                <path d="M9 19l3-2 3 2" />
            </>
        ),
        'Ходовая': (
            <>
                <circle cx="7" cy="17" r="3" />
                <circle cx="17" cy="17" r="3" />
                <path d="M7 14V9h10v5" />
                <path d="M9 9l2-4h2l2 4" />
                <path d="M7 17h10" />
                <path d="M11 11h2" />
            </>
        ),
        'Трансмиссия': (
            <>
                <circle cx="7" cy="12" r="4" />
                <circle cx="17" cy="12" r="4" />
                <path d="M11 12h2" />
                <path d="M7 8V5" />
                <path d="M17 16v3" />
                <path d="M5 5h4" />
                <path d="M15 19h4" />
            </>
        ),
        'Система отработанных газов': (
            <>
                <path d="M3 10h8l3 3h3" />
                <path d="M3 15h7l3-3" />
                <path d="M17 13h3v5h-3z" />
                <path d="M20 14h2" />
                <path d="M6 7V5" />
                <path d="M10 7V4" />
            </>
        ),
        'Автоэлектрика': (
            <>
                <path d="M13 2L5 13h6l-1 9 9-12h-6z" />
                <path d="M4 5h3" />
                <path d="M3 8h3" />
            </>
        ),
        'Другие': (
            <>
                <circle cx="5" cy="12" r="1.5" />
                <circle cx="12" cy="12" r="1.5" />
                <circle cx="19" cy="12" r="1.5" />
                <circle cx="12" cy="12" r="8" />
            </>
        ),
    };

    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {icons[name] || icons['Другие']}
        </svg>
    );
};