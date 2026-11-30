import Header from "../../../components/layout/header/header";
import Main from "../../../components/layout/main/main";
import Sidebar from "../../../components/layout/sidebar/sidebar";
import mainStyles from '../../../components/layout/main/main.module.css' 
import styles from '../styles/finance.module.css'
import RevenueCard from "../components/revenue-card/revenue-card";
import ProjectsSummaryCard from "../components/projects-summary-card/projects-summary-card";
import TopProjectsCard from "../components/top-projects-card/top-projects-card";
import { PROJECTS } from "../../../mocks/projects";
import { getMonthlyGrowth, getTopProjectsOfCurrentMonth } from "../../../mocks/utils/project-utils";
import { getCurrentMonthSummary, getPreviousMonthSummary } from "../../../mocks/utils/project-utils";

function FinanceScreen(){
    const topProjects = getTopProjectsOfCurrentMonth(PROJECTS);
    const currentSummary = getCurrentMonthSummary(PROJECTS);
    const previousSummary = getPreviousMonthSummary(PROJECTS);
    const monthlyGrowth = getMonthlyGrowth(currentSummary, previousSummary)

    return (<>
        <Header />
        <Sidebar />
        <Main className='mainSpaceAround'>
            <div className={`${mainStyles.mainContent} ${mainStyles.mainContentOneElement}`}>
                <div className={styles.sectionTitleWithIcon}>
                    <h1 className="sectionTitle">Finanças</h1>
                </div>
                <div className={styles.summaryGrid}>
                    <RevenueCard
                    received={currentSummary.paidRevenue}
                    forecast={currentSummary.expectedRevenue}
                    percentageChange={monthlyGrowth.revenueGrowth}
                    />

                    <ProjectsSummaryCard
                    projectsCount={currentSummary.totalProjects}
                    percentageChange={monthlyGrowth.projectsGrowth}
                    />
                    <div className={styles.fullWidthCard}>
                        <TopProjectsCard projects={topProjects} />
                    </div>
                </div>
            </div>
        </Main>
    </>);
}
export default FinanceScreen;