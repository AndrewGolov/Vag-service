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
	AppointmentFormPage,
} from './pages';
import { GarageLayout, CarForm } from './pages/garage/components';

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
						path: 'services',
						element: <ServicesPage />,
					},
					{
						path: 'services/add',
						element: <AddWork />,
					},
					{
						path: 'services/all_works',
						element: <WorksListPage />,
					},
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
				],
			},
			{
				path: '*',
				element: <div>404 Page Not Found</div>,
			},
		],
	},
]);
