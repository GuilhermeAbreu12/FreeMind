export function getTopProjectsOfCurrentMonth(
    projects,
    referenceDate = new Date()
) {
    const currentMonth = referenceDate.getMonth();
    const currentYear = referenceDate.getFullYear();

    const topProjects = projects
        .filter(project => {
            const [year, month] = project.Deadline
                .split('-')
                .map(Number);

            return (
                year === currentYear &&
                month === currentMonth + 1
            );
        })
        .sort((a, b) => b.Value - a.Value)
        .slice(0, 4);

    // Adapta os nomes das propriedades para o TopProjectsCard
    return topProjects.map(project => ({
        id: project.Id,
        name: project.Name,
        client: project.Client,
        value: project.Value,
        status: project.Status
    }));
}

export function getCurrentMonthSummary(
    projects,
    referenceDate = new Date()
) {
    const currentMonth = referenceDate.getMonth();
    const currentYear = referenceDate.getFullYear();

    // Filtra os projetos do mês atual
    const currentMonthProjects = projects.filter(project => {
        const [year, month] = project.Deadline
            .split('-')
            .map(Number);

        return (
            year === currentYear &&
            month === currentMonth + 1
        );
    });

    // Conta os projetos por status
    const inProgress = currentMonthProjects.filter(
        project => project.Status === "Em andamento"
    ).length;

    const completed = currentMonthProjects.filter(
        project => project.Status === "Concluído"
    ).length;
    
    let expectedRevenue = 0
    let paidRevenue = 0
    for (const project of currentMonthProjects){
        switch (project.Status){
            case "Em andamento":
                expectedRevenue += project.Value;
                break;
            case "Concluído":
                paidRevenue += project.Value;
                break;
        }
    }

    // Soma o valor de todos os projetos do mês
    const totalRevenue = currentMonthProjects.reduce(
        (total, project) => total + project.Value,
        0
    );

    return {
        totalProjects: currentMonthProjects.length,
        inProgress,
        completed,
        expectedRevenue,
        paidRevenue,
        totalRevenue
    };
}

export function getNextProject(
    projects,
    referenceDate = new Date()
) {
    // Filtra projetos que ainda não foram concluídos ou pausados
    const upcomingProjects = projects.filter(project => {
        const [year, month, day] = project.Deadline
            .split('-')
            .map(Number);

        const deadline = new Date(year, month - 1, day);

        const today = new Date(
            referenceDate.getFullYear(),
            referenceDate.getMonth(),
            referenceDate.getDate()
        );

        return (
            deadline >= today &&
            project.Status !== "Concluído" &&
            project.Status !== "Pausado"
        );
    });

    // Ordena pela data de vencimento mais próxima
    upcomingProjects.sort((a, b) => {
        return a.Deadline.localeCompare(b.Deadline);
    });

    // Retorna o primeiro projeto ou null
    return upcomingProjects[0] || null;
}

export function ConvertDate(nextProject){
    function BreakDate(nextProject){
        console.log(nextProject)
        const [ year, month, day ] = nextProject.Deadline.split('-')
        return { year, month, day }
    }
    function GetWeekDay(nextProject) {
        const [year, month, day] = nextProject.Deadline.split('-')
        const parsedDate = new Date(year, month - 1, day);

        return new Intl.DateTimeFormat("pt-BR", {
            weekday: "long"
        }).format(parsedDate);
    }
    function ConvertMonth(month){
        let convertedMonth;
        switch (month){
            case '1':
                convertedMonth = 'Janeiro'
                break
            case '2':
                convertedMonth = 'Fevereiro'
                break
            case '3':
                convertedMonth = 'Março'
                break
            case '4':
                convertedMonth = 'Abril'
                break
            case '5':
                convertedMonth = 'Maio'
                break
            case '6':
                convertedMonth = 'Junho'
                break
            case '7':
                convertedMonth = 'Julho'
                break
            case '8':
                convertedMonth = 'Agosto'
                break
            case '9':
                convertedMonth = 'Setembro'
                break
            case '10':
                convertedMonth = 'Outubro'
                break
            case '11':
                convertedMonth = 'Novembro'
                break
            case '12':
                convertedMonth = 'Dezembro'
                break
            default:
                convertedMonth = "Data Inválida"
        }
        return convertedMonth
    }
    const year = BreakDate(nextProject).year
    const month = ConvertMonth(BreakDate(nextProject).month)
    const day = BreakDate(nextProject).day
    const unconvertedMonth = BreakDate(nextProject).month;
    const dayOfWeek = GetWeekDay(nextProject);
    return { year, month, day, unconvertedMonth, dayOfWeek }
}

export function getPreviousMonthSummary(
    projects,
    referenceDate = new Date()
) {
    // Identifica o mês e o ano anteriores
    const previousMonth = new Date(
        referenceDate.getFullYear(),
        referenceDate.getMonth() - 1,
        1
    );

    const previousMonthNumber = previousMonth.getMonth() + 1;
    const previousYear = previousMonth.getFullYear();

    // Filtra os projetos concluídos no mês anterior
    const previousMonthProjects = projects.filter(project => {
        const [year, month] = project.Deadline
            .split('-')
            .map(Number);

        return (
            year === previousYear &&
            month === previousMonthNumber &&
            project.Status === "Concluído"
        );
    });

    // Soma o valor dos projetos concluídos
    const completedValue = previousMonthProjects.reduce(
        (total, project) => total + project.Value,
        0
    );

    return {
        completedProjects: previousMonthProjects.length,
        completedValue
    };
}

export function getMonthlyGrowth(current, previous) {
    const calculateGrowth = (currentValue, previousValue) => {
        if (previousValue === 0) {
            return currentValue === 0 ? 0 : null;
        }

        return (
            ((currentValue - previousValue) / previousValue) * 100
        );
    };

    return {
        projectsGrowth: calculateGrowth(
            current.totalProjects,
            previous.completedProjects
        ),

        revenueGrowth: calculateGrowth(
            current.totalRevenue,
            previous.completedValue
        )
    };
}

export function getClientProjectCount(projects, clientName) {
    return projects.filter(
        project => project.Client === clientName
    ).length;
}
