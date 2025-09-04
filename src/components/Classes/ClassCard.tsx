import { Class } from '@/types'

interface ClassCardProps {
  classData: Class
  isSelected: boolean
  onClick: () => void
  studentCount: number
}

export default function ClassCard({ classData, isSelected, onClick, studentCount }: ClassCardProps) {
  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'bg-blue-50 border-blue-200 text-blue-800',
      green: 'bg-green-50 border-green-200 text-green-800',
      purple: 'bg-purple-50 border-purple-200 text-purple-800',
      red: 'bg-red-50 border-red-200 text-red-800',
      yellow: 'bg-yellow-50 border-yellow-200 text-yellow-800'
    }
    return colorMap[color as keyof typeof colorMap] || colorMap.blue
  }

  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-lg cursor-pointer transition-all duration-200 border-2 ${
        isSelected
          ? 'border-primary-500 bg-primary-50 shadow-md'
          : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-gray-900">{classData.name}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getColorClasses(classData.color)}`}>
          {classData.subject}
        </span>
      </div>
      
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>{studentCount} élèves</span>
        <span>Créée le {classData.createdAt.toLocaleDateString('fr-FR')}</span>
      </div>
    </div>
  )
}