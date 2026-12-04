function getProjectEvents(projects = []) {
    return projects
        .filter(project => project.delivery_date)
        .map(project => {
            const [year, month, day] = project.delivery_date
                .split('-')
                .map(Number);

            const deadline = new Date(year, month - 1, day);

            return {
                id: project.id,
                title: project.name,
                start: deadline,
                end: deadline,
                desc: project.description || '',
                tipo: 'projeto'
            };
        });
}

export default getProjectEvents;
