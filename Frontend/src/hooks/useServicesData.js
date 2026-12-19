import { useState, useCallback } from 'react';
import { useFetchData } from './useFetchData';
import { useSelector } from 'react-redux';
import { selectSelectedWorksId } from '../selector';

export const useServicesData = () => {
	const [works, setWorks] = useState([]);
	const addedServicesId = useSelector(selectSelectedWorksId);
	const getWorks = useCallback(({ works }) => {
		setWorks(works || []);
	}, []);
	useFetchData({
		url: '/api/services/all_works',
		onSuccess: getWorks,
		errorMessage: 'Ошибка при загрузке списка работ',
	});

	const addedServicesData = works.filter(({ _id }) => addedServicesId.includes(_id));

    return {addedServicesData, works}
};
