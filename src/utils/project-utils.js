
import { ConvertDate } from './date-utils';

// Normaliza o nome do status
function normalizeStatus(status) {
    return status
        ?.normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

// Obtém o nome do status do projeto
function getProjectStatus(project) {
    return normalizeStatus(project.project_status?.name);
}

// Obtém o valor financeiro do projeto
function getProjectValue(project) {
    return Number(project.total_value) || 0;
}

// Verifica se a data de entrega pertence ao mês e ano informados
function isProjectFromMonth(project, month, year) {
    if (!project.delivery_date) return false;

    const [projectYear, projectMonth] = project.delivery_date
        .split('-')
        .map(Number);

    return projectYear === year && projectMonth === month + 1;
}

// Retorna os projetos com maior valor do mês atual
export function getTopProjectsOfCurrentMonth(
    projects,
    referenceDate = new Date()
) {
    const currentMonth = referenceDate.getMonth();
    const currentYear = referenceDate.getFullYear();

    const topProjects = projects
        .filter(project =>
            isProjectFromMonth(project, currentMonth, currentYear)
        )
        .sort((a, b) =>
            getProjectValue(b) - getProjectValue(a)
        )
        .slice(0, 4);

    return topProjects.map(project => ({
        id: project.id,
        name: project.name,
        client: project.client?.name || 'Cliente não informado',
        value: getProjectValue(project),
        status: project.project_status?.name
    }));
}

// Obtém o resumo dos projetos do mês atual
export function getCurrentMonthSummary(
    projects,
    referenceDate = new Date()
) {
    const currentMonth = referenceDate.getMonth();
    const currentYear = referenceDate.getFullYear();

    const currentMonthProjects = projects.filter(project =>
        isProjectFromMonth(project, currentMonth, currentYear)
    );

    const inProgress = currentMonthProjects.filter(
        project => getProjectStatus(project) === 'em andamento'
    ).length;

    const completed = currentMonthProjects.filter(
        project => getProjectStatus(project) === 'concluido'
    ).length;

    let expectedRevenue = 0;
    let paidRevenue = 0;

    for (const project of currentMonthProjects) {
        switch (getProjectStatus(project)) {
            case 'em andamento':
                expectedRevenue += getProjectValue(project);
                break;

            case 'concluido':
                paidRevenue += getProjectValue(project);
                break;
        }
    }

    const totalRevenue = currentMonthProjects.reduce(
        (total, project) => total + getProjectValue(project),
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

// Obtém o próximo projeto com entrega futura
export function getNextProject(
    projects,
    referenceDate = new Date()
) {
    const today = new Date(
        referenceDate.getFullYear(),
        referenceDate.getMonth(),
        referenceDate.getDate()
    );

    const upcomingProjects = projects.filter(project => {
        if (!project.delivery_date) return false;

        const [year, month, day] = project.delivery_date
            .split('-')
            .map(Number);

        const deadline = new Date(year, month - 1, day);

        const status = getProjectStatus(project);

        return (
            deadline >= today &&
            status !== 'concluido' &&
            status !== 'pausado'
        );
    });

    upcomingProjects.sort((a, b) =>
        a.delivery_date.localeCompare(b.delivery_date)
    );

    return upcomingProjects[0] || null;
}

// Converte a data de entrega de um projeto
export function ConvertProjectDate(project) {
    return ConvertDate(project.delivery_date);
}

// Obtém o resumo dos projetos concluídos no mês anterior
export function getPreviousMonthSummary(
    projects,
    referenceDate = new Date()
) {
    const previousMonth = new Date(
        referenceDate.getFullYear(),
        referenceDate.getMonth() - 1,
        1
    );

    const previousMonthProjects = projects.filter(project => {
        const isPreviousMonth = isProjectFromMonth(
            project,
            previousMonth.getMonth(),
            previousMonth.getFullYear()
        );

        return (
            isPreviousMonth &&
            getProjectStatus(project) === 'concluido'
        );
    });

    const completedValue = previousMonthProjects.reduce(
        (total, project) => total + getProjectValue(project),
        0
    );

    return {
        completedProjects: previousMonthProjects.length,
        completedValue
    };
}

// Calcula o crescimento mensal
export function getMonthlyGrowth(current, previous) {
    const calculateGrowth = (currentValue, previousValue) => {
        if (previousValue === 0) {
            return currentValue === 0 ? 0 : null;
        }

        return (
            (currentValue - previousValue) / previousValue
        ) * 100;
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

// Conta quantos projetos pertencem a determinado cliente
export function getClientProjectCount(projects, clientName) {
    return projects.filter(
        project => project.client?.name === clientName
    ).length;
}
