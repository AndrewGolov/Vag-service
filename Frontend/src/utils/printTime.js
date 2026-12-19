export const printTime = (totalMin) => {
        const hours = Math.trunc(totalMin / 60);
        const min = totalMin % 60;

        if (hours === 0) return `${min} мин.`;
        if (min === 0) return `${hours} ч.`;

        return `${hours} ч. ${min} мин.`;
    };