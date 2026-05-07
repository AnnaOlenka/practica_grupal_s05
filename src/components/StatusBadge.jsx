/**
 * @typedef {'success'|'warning'|'danger'|'info'} BadgeStatus
 */

const STATUS_CONFIG = {
  success: { label: 'Aprobado',  bg: '#dcfce7', color: '#166534' },
  warning: { label: 'Regular',   bg: '#fef9c3', color: '#854d0e' },
  danger:  { label: 'En Riesgo', bg: '#fee2e2', color: '#991b1b' },
  info:    { label: 'Info',      bg: '#dbeafe', color: '#1e40af' },
}

/**
 * Muestra una etiqueta de estado con color semántico.
 * Usa inline styles porque los valores son dinámicos según props.
 *
 * @param {{ status: BadgeStatus }} props
 */
function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.info

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 10px',
        borderRadius: '999px',
        fontSize: '0.72rem',
        fontWeight: 600,
        letterSpacing: '0.03em',
        backgroundColor: config.bg,
        color: config.color,
      }}
    >
      {config.label}
    </span>
  )
}

export default StatusBadge
