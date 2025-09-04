import { Resource } from '@/types'

interface ResourceCardProps {
  resource: Resource
  onEdit?: (resource: Resource) => void
  onDelete?: (resourceId: string) => void
}

export default function ResourceCard({ resource, onEdit, onDelete }: ResourceCardProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'document':
        return '📄'
      case 'video':
        return '🎥'
      case 'link':
        return '🔗'
      case 'image':
        return '🖼️'
      default:
        return '📁'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'document':
        return 'bg-blue-100 text-blue-800'
      case 'video':
        return 'bg-red-100 text-red-800'
      case 'link':
        return 'bg-green-100 text-green-800'
      case 'image':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const handleClick = () => {
    if (resource.type === 'link') {
      window.open(resource.url, '_blank')
    } else {
      // Pour les documents, on pourrait ouvrir un modal ou télécharger
      console.log('Ouvrir ressource:', resource.title)
    }
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-lg">{getTypeIcon(resource.type)}</span>
          <h3 className="font-semibold text-gray-900">{resource.title}</h3>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(resource.type)}`}>
            {resource.type}
          </span>
          {onEdit && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onEdit(resource)
              }}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              ✏️
            </button>
          )}
          {onDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete(resource.id)
              }}
              className="text-gray-400 hover:text-red-600 transition-colors"
            >
              🗑️
            </button>
          )}
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-3">{resource.description}</p>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>Ajouté le {formatDate(resource.createdAt)}</span>
        <button
          onClick={handleClick}
          className="text-primary-600 hover:text-primary-700 font-medium"
        >
          {resource.type === 'link' ? 'Ouvrir' : 'Télécharger'}
        </button>
      </div>
    </div>
  )
}