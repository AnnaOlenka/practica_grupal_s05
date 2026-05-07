import MetricCard from './MetricCard'
import StatusBadge from './StatusBadge'

/**
 * Dashboard principal. Recibe métricas del padre (App) y las distribuye
 * a cada MetricCard mediante props (flujo unidireccional: App → Dashboard → MetricCard).
 *
 * @param {{
 *   title: string,
 *   subtitle: string,
 *   metrics: import('../App').Metric[]
 * }} props
 */
function Dashboard({ title, subtitle, metrics }) {
  return (
    <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#111827' }}>{title}</h1>
        <p style={{ color: '#6b7280', marginTop: '0.4rem' }}>{subtitle}</p>
      </header>

      {/* Grid responsivo via CSS inline — el Ingeniero de Estilos puede moverlo a módulo */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {metrics.map((metric) => (
          <MetricCard
            key={metric.id}
            title={metric.title}
            value={metric.value}
            unit={metric.unit}
            progress={metric.progress}
            status={metric.status}
            description={metric.description}
          >
            {/* children: composición — el badge de estado también se pasa como hijo */}
            <StatusBadge status={metric.status} />
          </MetricCard>
        ))}
      </div>
    </main>
  )
}

export default Dashboard
