import { createBrowserRouter } from 'react-router';
import { App } from './App';
import {
	Home,
	Auth,
	AccPage,
	Garage,
	Calendar,
	WorksListPage,
	ServicesPage,
	AddWork,
	AddComplex,
	AppointmentFormPage,
	Profile,
	ErrorPage,
	ManagerPage,
} from './pages';
import { Basket } from './components';
import { GarageLayout, CarForm } from './pages/garage/components';
import { UserServicesStory } from './pages/Acc-page/components/user-services-story/user-services-story';
import { AppointmentsListPage } from './pages/Manager-pages/Appointments-list-page/Appointments-list-page';
import { ClientsListPage } from './pages/Manager-pages/Clients-list-page/Clients-list-page';

export const router = createBrowserRouter([
	{
		element: <App />,
		children: [
			{
				path: '/',
				element: <Home />,
			},
			{
				path: '/login',
				element: <Auth />,
			},
			{
				path: '/register',
				element: <Auth />,
			},
			{
				path: '/account',
				element: <AccPage />,
				children: [
					{
						index: true,
						element: <UserServicesStory />,
					},
					{
						path: 'profile',
						element: <Profile />,
					},

					{
						path: 'services',
						element: <ServicesPage />,
					},
					{
						path: 'services/add',
						element: <AddWork />,
					},
					{
						path: 'services/add_complex',
						element: <AddComplex />,
					},
					{
						path: 'services/all_works',
						element: <WorksListPage />,
					},
					{ path: 'basket', element: <Basket /> },
					{
						path: 'my-garage',
						element: <Garage />,
						children: [
							{
								index: true,
								element: <GarageLayout />,
							},
							{
								path: 'add',
								element: <CarForm />,
							},
							{
								path: ':id',
								element: <CarForm />,
							},
						],
					},
					{
						path: 'appointment_form',
						element: <AppointmentFormPage />,
					},
					{
						path: 'appointment_form/choose_day',
						element: <Calendar />,
					},
					{
						path: 'manager',
						element: <ManagerPage />,
						children: [
							{
								path: 'client_appointments',
								element: <AppointmentsListPage />,
							},
							{
								path: 'clients',
								element: <ClientsListPage />,
							},
							{
								path: 'order',
								element: (
									<ErrorPage errorMessage="Приносим свои извинения, страница находится в стадии разработки" />
								),
							},
						],
					},
				],
			},
			{
				path: '*',
				element: <ErrorPage errorMessage="Такая страница не найдена!" />,
			},
		],
	},
]);
