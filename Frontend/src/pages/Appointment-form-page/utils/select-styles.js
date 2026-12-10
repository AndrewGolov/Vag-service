export const selectStyles = {
	control: (base, state) => ({
		...base,
		minHeight: '54px',
		background: 'rgba(255,255,255,0.045)',
		border: state.isFocused
			? '1px solid #fdb813'
			: '1px solid rgba(255,255,255,0.1)',
		borderRadius: '12px',
		boxShadow: state.isFocused
			? '0 0 0 3px rgba(253,184,19,0.1)'
			: 'none',
		cursor: 'pointer',
		'&:hover': {
			borderColor: '#fdb813',
		},
	}),
	menu: (base) => ({
		...base,
		background: '#24262e',
		border: '1px solid rgba(255,255,255,0.1)',
		borderRadius: '12px',
		overflow: 'hidden',
		zIndex: 10,
	}),
	option: (base, state) => ({
		...base,
		background: state.isSelected
			? 'rgba(253,184,19,0.2)'
			: state.isFocused
				? 'rgba(255,255,255,0.07)'
				: 'transparent',
		color: state.isSelected ? '#fdb813' : '#e5e5e5',
		cursor: 'pointer',
		padding: '12px 16px',
		'&:active': {
			background: 'rgba(253,184,19,0.25)',
		},
	}),
	singleValue: (base) => ({
		...base,
		color: '#f1f1f1',
	}),
	placeholder: (base) => ({
		...base,
		color: '#858791',
	}),
	input: (base) => ({
		...base,
		color: '#f1f1f1',
	}),
	indicatorSeparator: () => ({
		display: 'none',
	}),
	dropdownIndicator: (base) => ({
		...base,
		color: '#858791',
		'&:hover': {
			color: '#fdb813',
		},
	}),
};
