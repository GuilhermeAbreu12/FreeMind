
import {
  FiDollarSign,
  FiTrendingUp,
  FiTrendingDown
} from "react-icons/fi";

import styles from "./revenue-card.module.css";

function RevenueCard({
  received = 0,
  forecast = 0,
  percentageChange = null
}) {
  const total = received + forecast;
  const hasComparison = percentageChange !== null;
  const isPositive = hasComparison && percentageChange >= 0;

  const formatCurrency = (value) =>
    value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

  return (
    <section className={styles.revenueCard}>
      <div className={styles.cardHeader}>
        {/*
        <span className={styles.cardIcon}>
          <FiDollarSign />
        </span> */}

        <h2>Faturamento</h2>
      </div>

      <div className={styles.revenueContent}>
        <div className={styles.revenueItem}>
          <strong>{formatCurrency(received)}</strong>
          <span>Recebido</span>
        </div>

        <div className={styles.revenueItem}>
          <strong>{formatCurrency(forecast)}</strong>
          <span>Previsto</span>
        </div>

        <div className={styles.revenueItem}>
          <strong>{formatCurrency(total)}</strong>
          <span>Total</span>
        </div>

        <div className={`
          ${styles.revenueComparison} 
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

export default RevenueCard;