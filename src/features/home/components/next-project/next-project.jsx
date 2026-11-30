import styles from './next-project.module.css'
import { getNextProject, ConvertDate } from '../../../../mocks/utils/project-utils'
import { PROJECTS } from '../../../../mocks/projects'

function NextProject(){
    // Convert month
    let date;
    const nextProject = getNextProject(PROJECTS)
    nextProject ? date = ConvertDate(nextProject) : date;
    
    return (<>
        {nextProject ? <section className={styles.nextProject}> {/* Seção de próximos projetos */}
            <div className={styles.cardBody}>
                <p id={styles.projectTitle}>
                    {nextProject.Name}
                </p>
                <div className={styles.projectOwner}>
                    <p>
                        <span id={styles.projectEnterpriseName}>
                            {nextProject.Client}
                        </span>
                        <span id={styles.projectResponsiblePerson}>
                            | {nextProject.Responsible}
                        </span>
                    </p>
                </div>
            </div>
            <div className={styles.cardFooter}>
                <p id={styles.projectDate}>{date.day} de {date.month} - {date.dayOfWeek}</p>
            </div>
        </section> : 'Não encontramos um próximo projeto.'}
    </>
    )
}
export default NextProject;