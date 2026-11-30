
import { FiAward } from "react-icons/fi";

import styles from "./top-projects-card.module.css";

const statusClasses = {
  "Em andamento": styles.inProgress,
  "Concluído": styles.completed,
  "Pausado": styles.paused,
  "Em negociação": styles.negotiation
};

function TopProjectsCard({ projects = [] }) {
  const formatCurrency = (value) =>
    value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0
    });

  // Ordena uma cópia dos projetos pelo maior valor
  const topProjects = [...projects]
    .sort((a, b) => b.value - a.value)
    .slice(0, 4);

  return (
    <section className={styles.rankingCard}>
      <div className={styles.cardHeader}>
        {/*
        <span className={styles.cardIcon}>
          <FiAward />
        </span>*/}

        <h2>Projetos de maior valor</h2>
      </div>

      {topProjects.length > 0 ? (
        <div className={styles.tableWrapper}>
          <table className={styles.projectsTable}>
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Projeto</th>
                <th scope="col">Cliente</th>
                <th scope="col">Valor</th>
                <th scope="col">Status</th>
              </tr>
            </thead>

            <tbody>
              {topProjects.map((project, index) => (
                <tr key={project.id}>
                  <td data-label="#">
                    {index + 1}
                  </td>

                  <td data-label="Projeto">
                    <span className={styles.projectName}>
                      {project.name}
                    </span>
                  </td>

                  <td data-label="Cliente">
                    {project.client}
                  </td>

                  <td data-label="Valor">
                    <strong className={styles.projectValue}>
                      {formatCurrency(project.value)}
                    </strong>
                  </td>

                  <td data-label="Status">
                    <span
                      className={`${styles.statusBadge} ${
                        statusClasses[project.status] || styles.defaultStatus
                      }`}
                    >
                      <span className={styles.statusDot} />
                      {project.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className={styles.emptyMessage}>
          Nenhum projeto encontrado.
        </p>
      )}
    </section>
  );
}

export default TopProjectsCard;
