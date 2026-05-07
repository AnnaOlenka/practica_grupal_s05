import styles from '@styles/MetricCard.module.css'
import StatusBadge from './StatusBadge'

const PROGRESS_COLORS = {
  success: '#16a34a',
  warning: '#ca8a04',
  danger:  '#dc2626',
  info:    '#2563eb',
}

/**
 * Tarjeta individual de métrica.
 * Recibe datos vía props y acepta children para composición visual adicional.
 *
 * @param {{
 *   title: string,
 *   value: string|number,
 *   unit: string,
 *   progress: number,
 *   status: import('./StatusBadge').BadgeStatus,
 *   description: string,
 *   children?: import('react').ReactNode
 * }} props
 */
function MetricCard({ title, value, unit, progress, status, description, children }) {
  const progressColor = PROGRESS_COLORS[status] ?? PROGRESS_COLORS.info

  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {/* children: punto de composición para elementos extras del padre */}
        {children}
      </header>

      <p className={styles.value}>
        <span style={{ color: progressColor }}>{value}</span>
        <span className={styles.unit}>{unit}</span>
      </p>

      <p className={styles.description}>{description}</p>

      {/* Barra de progreso con color dinámico via inline style */}
      <div className={styles.progressTrack}>
        <div
          className={styles.progressBar}
          style={{ width: `${progress}%`, backgroundColor: progressColor }}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>

      <footer className={styles.footer}>
        <StatusBadge status={status} />
        <span className={styles.percent}>{progress}%</span>
      </footer>
    </article>
  )
}

export default MetricCard
