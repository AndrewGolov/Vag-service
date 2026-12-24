import { useState, useCallback } from 'react';
import { useFetchData } from './useFetchData';
import { useSelector } from 'react-redux';
import { selectSelectedWorksId } from '../selector';
import { calculationTotalPriceTime } from '../utils';

export const useServicesData = (requestDebounce) => {
	const [works, setWorks] = useState([]);
	const [complexes, setComplexes] = useState([]);
	const addedServicesId = useSelector(selectSelectedWorksId);
	//
	const getWorks = useCallback(({ work, complex }) => {
		if (!Array.isArray(work) || !Array.isArray(complex)) return;

		setComplexes(complex);
		setWorks(work);
	}, []);
	useFetchData({
		url: requestDebounce ? `/api/services?search=${encodeURIComponent(requestDebounce)}` : '/api/services',
		onSuccess: getWorks,
		errorMessage: 'Ошибка при загрузке списка работ',
	});

	const addedServicesData = works.concat(complexes).filter(({ id }) => addedServicesId.includes(id));
	const { totalDuration, totalCost } = calculationTotalPriceTime(addedServicesData);
	
	return { addedServicesData, works, complexes, totalDuration, totalCost };
};
