import { mockDashboardStats } from '@/data/mockData'
import StatsCard from './StatsCard'

export default function Dashboard() {
  const stats = [
    {
      title: 'Total élèves',
      value: mockDashboardStats.totalStudents,
      change: '+2 ce mois',
      changeType: 'positive' as const,
      icon: '👥',
      color: 'bg-blue-500'
    },
    {
      title: 'Classes actives',
      value: mockDashboardStats.totalClasses,
      change: 'Stable',
      changeType: 'neutral' as const,
      icon: '🏫',
      color: 'bg-green-500'
    },
    {
      title: 'Devoirs en attente',
      value: mockDashboardStats.pendingAssignments,
      change: '-1 cette semaine',
      changeType: 'positive' as const,
      icon: '📝',
      color: 'bg-yellow-500'
    },
    {
      title: 'Moyenne générale',
      value: mockDashboardStats.averageGrade.toFixed(1) + '/20',
      change: '+0.5 ce mois',
      changeType: 'positive' as const,
      icon: '📊',
      color: 'bg-purple-500'
    },
    {
      title: 'Taux de présence',
      value: mockDashboardStats.attendanceRate.toFixed(1) + '%',
      change: '+2% cette semaine',
      changeType: 'positive' as const,
      icon: '✅',
      color: 'bg-indigo-500'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Titre */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="mt-1 text-sm text-gray-600">
          Vue d'ensemble de vos classes et de l'activité récente
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Contenu principal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activité récente */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Activité récente
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm">✓</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    Devoir rendu par Emma Dubois
                  </p>
                  <p className="text-sm text-gray-500">
                    Devoir sur les fractions - Il y a 2 heures
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-sm">📝</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    Nouveau devoir créé
                  </p>
                  <p className="text-sm text-gray-500">
                    Contrôle de connaissances - Il y a 4 heures
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 text-sm">📚</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    Ressource partagée
                  </p>
                  <p className="text-sm text-gray-500">
                    Cours sur les fractions - Hier
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Prochains événements */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Prochains événements
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-red-600 text-sm">📅</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    Devoir sur les fractions
                  </p>
                  <p className="text-sm text-gray-500">
                    Échéance : 15 février 2024
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                    <span className="text-yellow-600 text-sm">📝</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    Contrôle de connaissances
                  </p>
                  <p className="text-sm text-gray-500">
                    Échéance : 20 février 2024
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm">🏖️</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    Vacances d'hiver
                  </p>
                  <p className="text-sm text-gray-500">
                    Du 17 au 25 février 2024
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}