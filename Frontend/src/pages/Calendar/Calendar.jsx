/* eslint-disable react-refresh/only-export-components */
import FullCalendar from '@fullcalendar/react';
import ruLocale from '@fullcalendar/react/locales/ru';
import '@fullcalendar/react/skeleton.css';
import '@fullcalendar/react/themes/forma/theme.css';
import '@fullcalendar/react/themes/forma/palettes/red.css';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	selectIsLoading,
	selectScheduleWorkTime,
	selectScheduleExceptionDays,
	selectSelectedWorksId,
} from '../../selector';
import { request, printTime } from '../../utils';
import { addTotalCost, addTotalDuration, setSchedule, setServerError } from '../../actions';
import { WheelLoader } from '../../components';
import { calendarPlugins, getDateKey, getDayClass } from './utils';
import { useFetchData } from '../../hooks';
import { SlotsModal } from './components';

import styled from 'styled-components';

const CalendarContainer = ({ className }) => {
	const [selectedDate, setSelectedDate] = useState(null);
	const [slotsData, setSlotsData] = useState([]);
	const [slotsModalIsOpen, setSlotsModalIsOpen] = useState(false);
	const [isLoadingSlots, setIsLoadingSlots] = useState(false);
	const dispatch = useDispatch();
	const isLoading = useSelector(selectIsLoading);
	const workTimeData = useSelector(selectScheduleWorkTime);
	const exceptionDays = useSelector(selectScheduleExceptionDays);
	const selectedServicesId = useSelector(selectSelectedWorksId);
	console.log('В календаре__выбранные ID---', selectedServicesId)

	const handleDateClick = useCallback(({ date, dateStr }) => {
		const dateKey = getDateKey(date);

		if (dateKey < getDateKey(new Date())) {
			return;
		}

		setSelectedDate(dateStr);
	}, []);

	const getSchedule = useCallback(({ scheduleData }) => dispatch(setSchedule(scheduleData)), [dispatch]);

	useEffect(() => {
		if (!selectedDate) return;
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setIsLoadingSlots(true);
		request(`/api/account/schedule/slots?date=${selectedDate}`, 'PATCH', { services: selectedServicesId })
			.then(({ error, slotsData, cost, duration }) => {
				console.log({ error, slotsData, cost, duration })
				if (error) {
					throw new Error(error);
				}
				dispatch(addTotalCost(cost));
				dispatch(addTotalDuration(printTime(duration)));
				setSlotsData(slotsData);
				setSlotsModalIsOpen(true);
			})
			.catch((e) => {
				console.error(e);
				dispatch(setServerError('Ошибка сервера, повторите попытку позже'));
			})
			.finally(() => setIsLoadingSlots(false));
	}, [selectedDate, dispatch, selectedServicesId]);

	useFetchData({
		url: '/api/account/schedule',
		onSuccess: getSchedule,
		errorMessage: 'Не удалось загрузить расписание',
	});

	if (isLoading) return <WheelLoader />;

	return (
		<div className={className}>
			<header className="calendar-heading">
				<h2>Календарь записи</h2>
				<p>Выберите удобную дату для обслуживания автомобиля</p>
			</header>

			<FullCalendar
				plugins={calendarPlugins}
				initialView="dayGridMonth"
				locale={ruLocale}
				colorScheme="dark"
				firstDay={1}
				headerToolbar={{
					left: 'prev,next today',
					center: 'title',
					right: '',
				}}
				toolbarClass="calendar-toolbar"
				toolbarTitleClass="calendar-toolbar-title"
				buttonClass="calendar-button"
				dayHeaderClass="calendar-day-header"
				dayHeaderInnerClass="calendar-day-header-text"
				dayCellClass={(props) => getDayClass({ ...props, selectedDate, workTimeData, exceptionDays })}
				dayCellTopClass="calendar-day-top"
				dayCellTopInnerClass="calendar-day-number"
				dateClick={handleDateClick}
				height="auto"
				fixedWeekCount={false}
				showNonCurrentDates={false}
			/>

			{isLoadingSlots && (
				<div className="slots-loader-overlay">
					<WheelLoader text="Загрузка доступных слотов..." />
				</div>
			)}

			<SlotsModal
				isOpen={slotsModalIsOpen}
				onCancel={() => setSlotsModalIsOpen(false)}
				selectedDate={selectedDate}
				slotsData={slotsData}
			/>
		</div>
	);
};

export const Calendar = styled(CalendarContainer)`
	padding: 24px;
	border-radius: 16px;
	background: linear-gradient(145deg, #202229, #191a20);
	border: 1px solid rgba(255, 255, 255, 0.07);
	position: relative;

	.slots-loader-overlay {
		position: absolute;
		inset: 0;
		z-index: 20;

		display: flex;
		align-items: center;
		justify-content: center;

		border-radius: inherit;

		background: rgba(25, 26, 32, 0.48);

		backdrop-filter: blur(7px);
		-webkit-backdrop-filter: blur(7px);

		animation: loader-appearance 0.2s ease-out;
	}

	@keyframes loader-appearance {
		from {
			opacity: 0;
		}

		to {
			opacity: 1;
		}
	}

	.calendar-heading {
		margin-bottom: 24px;

		h2 {
			margin: 0 0 8px;
			color: #f3f3f5;
			font-size: 23px;
			font-weight: 700;
		}

		p {
			margin: 0;
			color: #92949e;
			font-size: 14px;
		}
	}

	.calendar-toolbar-title {
		color: #f3f3f5;
		font-size: 21px;
		font-weight: 700;
		text-transform: capitalize;
	}

	.calendar-button {
		background: rgba(253, 184, 19, 0.09);
		border: 1px solid rgba(253, 184, 19, 0.3);
		border-radius: 8px;
		color: #fdb813;
		box-shadow: none;
		font-weight: 600;
		transition: all 0.2s ease;

		&:hover:not(:disabled) {
			background: #fdb813;
			border-color: #fdb813;
			color: #191a20;
		}

		&:disabled {
			opacity: 0.4;
			cursor: not-allowed;
		}
	}

	.calendar-day-header-text {
		color: #c8c9ce;
		font-weight: 600;
	}

	.calendar-day-number {
		color: #e1e1e5;
		text-decoration: none;
		font-weight: 500;
		transition: color 0.2s ease;
	}

	/* Общие стили ячеек */
	.calendar-day-cell {
		transition:
			background 0.2s ease,
			box-shadow 0.2s ease;
	}

	/* Рабочие дни */
	.calendar-day-cell--available {
		cursor: pointer;

		&:hover {
			background: rgba(253, 184, 19, 0.18);
		}

		.calendar-day-number {
			color: #f3f3f5;
		}
	}

	/* Выходные дни */
	.calendar-day-cell--off {
		background: rgba(110, 114, 125, 0.22);
		cursor: not-allowed;

		.calendar-day-number {
			color: #777b86;
		}

		&:hover {
			background: rgba(110, 114, 125, 0.22);
		}
	}

	/* Прошедшие дни */
	.calendar-day-cell--past {
		background: rgba(110, 114, 125, 0.18);
		cursor: not-allowed;

		.fc-daygrid-day-frame {
			background: rgba(110, 114, 125, 0.12);
		}

		.calendar-day-number {
			color: #666a74;
		}

		&:hover {
			background: rgba(110, 114, 125, 0.18);
		}
	}

	/* Сегодня */
	.calendar-day-cell--today {
		.fc-daygrid-day-frame {
			background: rgba(46, 160, 67, 0.32);
			box-shadow: inset 0 0 0 2px #35b957;
			border-radius: 6px;
		}

		.calendar-day-number {
			color: #62e681;
			font-weight: 800;
		}
	}

	/* Выбранная дата */
	.calendar-day-cell--selected {
		box-shadow: inset 0 0 0 2px #fdb813;

		.calendar-day-number {
			color: #fdb813;
			font-weight: 700;
		}
	}

	/* Даты соседних месяцев */
	.calendar-day-cell--other {
		opacity: 0.25;
		pointer-events: none;
	}

	@media (max-width: 768px) {
		padding: 16px;

		.calendar-heading {
			margin-bottom: 18px;

			h2 {
				font-size: 20px;
			}
		}

		.calendar-toolbar-title {
			font-size: 18px;
		}
	}

	@media (max-width: 480px) {
		padding: 12px;

		.calendar-heading p {
			font-size: 13px;
		}

		.calendar-toolbar-title {
			font-size: 16px;
		}

		.calendar-button {
			padding: 4px 7px;
			font-size: 12px;
		}
	}
`;
