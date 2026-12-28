export const printUserStatus = (role) => {
	switch (role) {
		case 0: {
			return 'АДМИНИСТРАТОР';
		}
		case 1: {
			return 'МЕНЕДЖЕР';
		}
		case 2: {
			return 'КЛИЕНТ';
		}

		default: {
			return 'ГОСТЬ';
		}
	}
};
