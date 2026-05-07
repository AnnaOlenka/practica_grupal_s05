import Dashboard from '@components/Dashboard'

/**
 * @typedef {Object} Metric
 * @property {string} id
 * @property {string} title
 * @property {string|number} value
 * @property {string} unit
 * @property {number} progress - valor 0-100
 * @property {'success'|'warning'|'danger'|'info'} status
 * @property {string} description
 */

/** @type {Metric[]} */
const METRICS_DATA = [
  {
    id: 'promedio',
    title: 'Promedio General',
    value: 14.8,
    unit: '/20',
    progress: 74,
    status: 'success',
    description: 'Promedio ponderado del semestre',
  },
  {
    id: 'asistencia',
    title: 'Asistencia',
    value: 87,
    unit: '%',
    progress: 87,
    status: 'warning',
    description: 'Porcentaje de clases asistidas',
  },
  {
    id: 'tareas',
    title: 'Tareas Entregadas',
    value: 11,
    unit: '/14',
    progress: 78,
    status: 'info',
    description: 'Prácticas y trabajos enviados',
  },
  {
    id: 'creditos',
    title: 'Créditos Aprobados',
    value: 32,
    unit: '/40',
    progress: 80,
    status: 'success',
    description: 'Créditos acumulados del ciclo',
  },
  {
    id: 'deuda',
    title: 'Cursos en Riesgo',
    value: 2,
    unit: ' cursos',
    progress: 20,
    status: 'danger',
    description: 'Cursos con asistencia crítica',
  },
  {
    id: 'ranking',
    title: 'Ranking de Aula',
    value: 8,
    unit: '/35',
    progress: 77,
    status: 'info',
    description: 'Posición en el grupo académico',
  },
]

/**
 * Componente raíz — orquesta props hacia Dashboard.
 * Arquitectura CSR: este componente se hidrata en runtime, no en el HTML inicial.
 */
function App() {
  return (
    <Dashboard
      title="Panel de Métricas Académicas"
      subtitle="Universidad Nacional del Centro del Perú — IS093A"
      metrics={METRICS_DATA}
    />
  )
}

export default App
