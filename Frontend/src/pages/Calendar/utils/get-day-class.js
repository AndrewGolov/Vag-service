import { getDateKey } from './get-date-key';

export const getDayClass = ({date,isPast,isToday,isOther,selectedDate,workTimeData,exceptionDays}) => {
    const dateKey = getDateKey(date);

    if (isPast || dateKey < getDateKey(new Date())) {
        return 'calendar-day-cell calendar-day-cell--past';
    }

    const exception = exceptionDays.find(
        ({ date }) => date === dateKey
    );

    const isWorkingDay = workTimeData.some(
        ({ day }) => day === date.getDay()
    );

    const isAvailable = exception
        ? !exception.isDayOff
        : isWorkingDay;

    return [
        'calendar-day-cell',
        selectedDate === dateKey && 'calendar-day-cell--selected',
        isToday && 'calendar-day-cell--today',
        isOther && 'calendar-day-cell--other',
        !isOther && (
            isAvailable
                ? 'calendar-day-cell--available'
                : 'calendar-day-cell--off'
        ),
    ]
        .filter(Boolean)
        .join(' ');
};