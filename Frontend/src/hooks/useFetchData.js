import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setLoading, setLoaded, setServerError } from '../actions';
import { request } from '../utils';

export const useFetchData = ({ url, onSuccess, errorMessage }) => {
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(setLoading());
		request(url)
			.then(({ error, ...respData }) => {
				if (error) {
					dispatch(setServerError(error));
					return;
				}

				onSuccess(respData);
			})
			.catch((e) => {
				console.error(e);
				dispatch(setServerError(errorMessage));
			})
			.finally(() => dispatch(setLoaded()));
	}, [dispatch, onSuccess, errorMessage, url]);
};
