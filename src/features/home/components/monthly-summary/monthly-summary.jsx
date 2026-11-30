import styles from './monthly-summary.module.css'
import { getCurrentMonthSummary } from '../../../../mocks/utils/project-utils'
import { PROJECTS } from '../../../../mocks/projects'

function MonthlySummary(){
    
    const summary = getCurrentMonthSummary(PROJECTS)

    return(<>
        <aside id={styles.aside}>
            <table id={styles.table}>
                <caption id={styles.caption}>Neste mês</caption>
                <tbody>
                    <tr>
                        <td className={`${styles.td} ${styles.metricLabel}`} id={styles.inProgress} colSpan={2}>Em andamento</td>
                        <td className={`${styles.td} ${styles.metricValues}`} colSpan={1}>{summary.inProgress}</td>
                    </tr>
                    <tr>
                        <td className={`${styles.td} ${styles.metricLabel}`} colSpan={2}>Concluídos</td>
                        <td className={`${styles.td} ${styles.metricValues}`} colSpan={1}>{summary.completed}</td>
                    </tr>
                    <tr>
                        <td className={`${styles.td} ${styles.metricLabel}`} colSpan={2}>Faturamento</td>
                        <td className={`${styles.td} ${styles.metricValues}`} colSpan={1}>R$ {summary.totalRevenue}</td>
                    </tr>
                </tbody>
            </table>
        </aside>
    </>)
}

export default MonthlySummary;