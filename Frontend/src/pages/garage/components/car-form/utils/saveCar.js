import { request } from '../../../../../utils';

export const saveCar = (carData, editCarId) =>
	editCarId
		? request(`/api/account/my-garage/${editCarId}`, 'PATCH', carData)
		: request('/api/account/my-garage/add', 'POST', carData);
