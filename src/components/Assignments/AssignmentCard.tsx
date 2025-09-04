import { Assignment } from '@/types'

interface AssignmentCardProps {
  assignment: Assignment
  onEdit?: (assignment: Assignment) => void
  onDelete?: (assignmentId: string) => void
}

export default function AssignmentCard({ assignment, onEdit, onDelete }: AssignmentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800'
      case 'draft':
        return 'bg-yellow-100 text-yellow-800'
      case 'graded':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'homework':
        return '📝'
      case 'quiz':
        return '❓'
      case 'exam':
        return '📋'
      case 'project':
        return '🎯'
      default:
        return '📄'
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const isOverdue = new Date(assignment.dueDate) < new Date() && assignment.status !== 'graded'

  return (
    <div className={`bg-white rounded-lg border-2 p-4 transition-all hover:shadow-md ${
      isOverdue ? 'border-red-200 bg-red-50' : 'border-gray-200'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-lg">{getTypeIcon(assignment.type)}</span>
          <h3 className="font-semibold text-gray-900">{assignment.title}</h3>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(assignment.status)}`}>
            {assignment.status === 'published' ? 'Publié' : 
             assignment.status === 'draft' ? 'Brouillon' : 'Noté'}
          </span>
          {onEdit && (
            <button
              onClick={() => onEdit(assignment)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              ✏️
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(assignment.id)}
              className="text-gray-400 hover:text-red-600 transition-colors"
            >
              🗑️
            </button>
          )}
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-3">{assignment.description}</p>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <span className="text-gray-500">
            <strong>Note max:</strong> {assignment.maxScore}
          </span>
          <span className="text-gray-500">
            <strong>Type:</strong> {assignment.type}
          </span>
        </div>
        <div className={`text-sm font-medium ${
          isOverdue ? 'text-red-600' : 'text-gray-600'
        }`}>
          Échéance: {formatDate(assignment.dueDate)}
          {isOverdue && <span className="ml-1">⚠️</span>}
        </div>
      </div>
    </div>
  )
}