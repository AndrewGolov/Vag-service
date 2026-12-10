export const mapSelectOptionsCar = (carsData) => carsData.map((car) => ({
        value: `${car?.brand} ${car?.model} ${car?.regNum || ''}`,
        label: `${car?.brand} ${car?.model} ${car?.regNum || ''}`,
    }));