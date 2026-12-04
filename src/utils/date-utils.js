export function getDayOfWeek(date) {
    return new Intl.DateTimeFormat("pt-BR", {
        weekday: "long"
    }).format(date);
}
export function getNameOfMonth(month){
    let nameOfMonth;
    switch (month){
        case 1:
            nameOfMonth = 'Janeiro'
            break
        case 2:
            nameOfMonth = 'Fevereiro'
            break
        case 3:
            nameOfMonth = 'Março'
            break
        case 4:
            nameOfMonth = 'Abril'
            break
        case 5:
            nameOfMonth = 'Maio'
            break
        case 6:
            nameOfMonth = 'Junho'
            break
        case 7:
            nameOfMonth = 'Julho'
            break
        case 8:
            nameOfMonth = 'Agosto'
            break
        case 9:
            nameOfMonth = 'Setembro'
            break
        case 10:
            nameOfMonth = 'Outubro'
            break
        case 11:
            nameOfMonth = 'Novembro'
            break
        case 12:
            nameOfMonth = 'Dezembro'
            break
        default:
            nameOfMonth = "Data Inválida"
    }
    return nameOfMonth;
}

export function ConvertDate(date) {
    if (!date) return null;

    const [year, month, day] = date.split('-');

    const convertedMonth = getNameOfMonth(Number(month));
    const parsedDate = new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    );

    const dayOfWeek = getDayOfWeek(parsedDate);

    return {
        year,
        month: convertedMonth,
        day,
        unconvertedMonth: month,
        dayOfWeek
    };
}