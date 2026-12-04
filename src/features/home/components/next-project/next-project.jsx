import styles from './next-project.module.css';

import { useProjects } from '../../../projects/hooks/use-project';
import { ConvertDate } from '../../../../utils/date-utils';
import { getNextProject, ConvertProjectDate } from '../../../../utils/project-utils';

function NextProject({ userID }) {
    const { projects, loading, error } = useProjects(userID);

    // Obtém a data atual no formato YYYY-MM-DD
    const today = new Date();
    const todayFormatted = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, '0'),
        String(today.getDate()).padStart(2, '0')
    ].join('-');

    // Encontra o projeto com a próxima data de entrega
    const nextProject = getNextProject(projects);

    // Estados de carregamento e erro
    if (loading) {
        return <p>Carregando próximo projeto...</p>;
    }

    if (error) {
        return <p>Não foi possível carregar o próximo projeto.</p>;
    }

    if (!nextProject) {
        return <p>Não encontramos um próximo projeto.</p>;
    }
    const date = nextProject
        ? ConvertProjectDate(nextProject)
        : null;

    return (
        <section className={styles.nextProject}>
            <div className={styles.cardBody}>
                <p id={styles.projectTitle}>
                    {nextProject.name}
                </p>

                <div className={styles.projectOwner}>
                    <p>
                        <span id={styles.projectEnterpriseName}>
                            {nextProject.client?.name || 'Cliente não informado'}
                        </span>
                        <span id={styles.projectResponsiblePerson}>
                            | {nextProject.client?.responsible_name || 'Cliente não informado'}
                        </span>
                    </p>
                </div>
            </div>

            <div className={styles.cardFooter}>
                <p id={styles.projectDate}>
                    {date.day} de {date.month} - {date.dayOfWeek}
                </p>
            </div>
        </section>
    );
}

export default NextProject;