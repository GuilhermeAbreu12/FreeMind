import {
  FiBriefcase,
  FiTrendingUp,
  FiTrendingDown
} from "react-icons/fi";

import styles from "./projects-summary-card.module.css";

function ProjectsSummaryCard({
  projectsCount = 0,
  percentageChange = null
}) {
  const hasComparison = percentageChange !== null;
  const isPositive = hasComparison && percentageChange >= 0;
  
  return (
    <section className={styles.projectsCard}>
      <div className={styles.cardHeader}>
        <h2>Projetos atuais</h2>
      </div>

      <div className={styles.projectsContent}>
        <div className={styles.projectsCount}>
          <strong>{projectsCount}</strong>
          <span>projetos</span>
        </div>

        <div className={`
          ${styles.projectsComparison} 
          ${hasComparison
            ? isPositive
              ? styles.positive
              : styles.negative
            : ""
          }`
        }>
          {hasComparison ? (
            <>
              {isPositive ? <FiTrendingUp /> : <FiTrendingDown />}

              <strong>
                {isPositive ? "+" : ""}
                {percentageChange.toLocaleString("pt-BR")}%
              </strong>
            </>
          ) : (
            <strong>Sem comparação</strong>
          )}

          <span>vs. mês anterior</span>
        </div>
      </div>
    </section>
  );
}

export default ProjectsSummaryCard;
