import styles from './monthly-summary.module.css';

import { getCurrentMonthSummary } from '../../../../utils/project-utils';
import { useProjects } from '../../../projects/hooks/use-project';

import { authContext } from '../../../../contexts/AuthContext';
import { useContext } from 'react';

function MonthlySummary() {
    const { userID } = useContext(authContext);

    const {
        projects = [],
        loading,
        error
    } = useProjects(userID);

    // Evita calcular o resumo antes de carregar os projetos
    
    
    const summary = getCurrentMonthSummary(projects);

    if (loading) {
        return <p>Carregando resumo...</p>;
    }

    if (error) {
        return <p>Não foi possível carregar o resumo.</p>;
    }

    return (
        <aside id={styles.aside}>
            <table id={styles.table}>
                <caption id={styles.caption}>Neste mês</caption>

                <tbody>
                    <tr>
                        <td
                            className={`${styles.td} ${styles.metricLabel}`}
                            id={styles.inProgress}
                            colSpan={2}
                        >
                            Em andamento
                        </td>

                        <td
                            className={`${styles.td} ${styles.metricValues}`}
                        >
                            {summary.inProgress}
                        </td>
                    </tr>

                    <tr>
                        <td
                            className={`${styles.td} ${styles.metricLabel}`}
                            colSpan={2}
                        >
                            Concluídos
                        </td>

                        <td
                            className={`${styles.td} ${styles.metricValues}`}
                        >
                            {summary.completed}
                        </td>
                    </tr>

                    <tr>
                        <td
                            className={`${styles.td} ${styles.metricLabel}`}
                            colSpan={2}
                        >
                            Faturamento
                        </td>

                        <td
                            className={`${styles.td} ${styles.metricValues}`}
                        >
                            {summary.totalRevenue.toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                            })}
                        </td>
                    </tr>
                </tbody>
            </table>
        </aside>
    );
}

export default MonthlySummary;